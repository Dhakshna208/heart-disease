import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'csv-parse/sync';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FEATURE_NAMES = ['age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal'];

let model = null;

function loadData() {
    const csvPath = path.join(__dirname, 'data', 'heart.csv');
    const content = fs.readFileSync(csvPath, 'utf-8');
    return parse(content, { columns: true, skip_empty_lines: true }).map(row => ({
        features: FEATURE_NAMES.map(f => parseFloat(row[f])),
        target: parseInt(row.target)
    }));
}

class DecisionTree {
    constructor(maxDepth = 10, minSamples = 5, featureSubset = null) {
        this.maxDepth = maxDepth;
        this.minSamples = minSamples;
        this.featureSubset = featureSubset;
        this.root = null;
        this.featureSplits = {};
    }

    gini(data) {
        if (data.length === 0) return 0;
        const p = data.filter(d => d.target === 1).length / data.length;
        return 1 - p * p - (1 - p) * (1 - p);
    }

    findBestSplit(data) {
        let bestGain = 0;
        let bestSplit = null;
        const parentGini = this.gini(data);
        const features = this.featureSubset || FEATURE_NAMES.map((_, i) => i);

        for (const fi of features) {
            const values = [...new Set(data.map(d => d.features[fi]))].sort((a, b) => a - b);

            for (let i = 0; i < values.length - 1; i++) {
                const threshold = (values[i] + values[i + 1]) / 2;
                const left = data.filter(d => d.features[fi] <= threshold);
                const right = data.filter(d => d.features[fi] > threshold);

                if (left.length < 2 || right.length < 2) continue;

                const gain = parentGini -
                    (left.length / data.length) * this.gini(left) -
                    (right.length / data.length) * this.gini(right);

                if (gain > bestGain) {
                    bestGain = gain;
                    bestSplit = { fi, threshold, left, right, gain };
                }
            }
        }
        return bestSplit;
    }

    build(data, depth = 0) {
        const positives = data.filter(d => d.target === 1).length;
        const prob = positives / data.length;

        if (depth >= this.maxDepth || data.length < this.minSamples || prob === 0 || prob === 1) {
            return { leaf: true, prob };
        }

        const split = this.findBestSplit(data);
        if (!split || split.gain < 0.01) {
            return { leaf: true, prob };
        }

        this.featureSplits[split.fi] = (this.featureSplits[split.fi] || 0) + split.gain;

        return {
            leaf: false,
            fi: split.fi,
            threshold: split.threshold,
            left: this.build(split.left, depth + 1),
            right: this.build(split.right, depth + 1)
        };
    }

    train(data) {
        this.root = this.build(data);
    }

    predictOne(features, node = this.root) {
        if (node.leaf) return node.prob;
        return features[node.fi] <= node.threshold
            ? this.predictOne(features, node.left)
            : this.predictOne(features, node.right);
    }
}

class RandomForest {
    constructor(numTrees = 100, maxDepth = 8, minSamples = 5) {
        this.numTrees = numTrees;
        this.maxDepth = maxDepth;
        this.minSamples = minSamples;
        this.trees = [];
        this.importance = {};
    }

    bootstrap(data) {
        const sample = [];
        for (let i = 0; i < data.length; i++) {
            sample.push(data[Math.floor(Math.random() * data.length)]);
        }
        return sample;
    }

    getRandomFeatures() {
        const numFeatures = Math.ceil(Math.sqrt(FEATURE_NAMES.length));
        const indices = FEATURE_NAMES.map((_, i) => i);
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }
        return indices.slice(0, numFeatures);
    }

    train(data) {
        this.trees = [];
        this.importance = {};

        for (let i = 0; i < this.numTrees; i++) {
            const sample = this.bootstrap(data);
            const featureSubset = this.getRandomFeatures();
            const tree = new DecisionTree(this.maxDepth, this.minSamples, featureSubset);
            tree.train(sample);
            this.trees.push(tree);

            for (const [fi, gain] of Object.entries(tree.featureSplits)) {
                this.importance[fi] = (this.importance[fi] || 0) + gain;
            }
        }

        let correct = 0;
        for (const sample of data) {
            const prob = this.predict(sample.features);
            if ((prob >= 0.5 ? 1 : 0) === sample.target) correct++;
        }
        return correct / data.length;
    }

    predict(features) {
        const predictions = this.trees.map(tree => tree.predictOne(features));
        return predictions.reduce((a, b) => a + b, 0) / predictions.length;
    }

    getFeatureImportance() {
        const total = Object.values(this.importance).reduce((a, b) => a + b, 1);
        const result = {};
        FEATURE_NAMES.forEach((name, i) => {
            result[name] = (this.importance[i] || 0) / total;
        });
        return Object.fromEntries(Object.entries(result).sort((a, b) => b[1] - a[1]));
    }
}

export function trainModel() {
    const data = loadData();
    model = new RandomForest(100, 8, 5);
    const accuracy = model.train(data);

    console.log(`🌲 Random Forest Model Trained`);
    console.log(`   Trees: 100 | Depth: 8 | Accuracy: ${(accuracy * 100).toFixed(1)}%`);
    return accuracy;
}

export function predict(data) {
    const features = FEATURE_NAMES.map(f => parseFloat(data[f]));
    const probability = model.predict(features);
    const riskScore = Math.round(probability * 1000) / 10;

    return {
        prediction: riskScore >= 50 ? 1 : 0,
        riskScore,
        featureImportance: model.getFeatureImportance()
    };
}
