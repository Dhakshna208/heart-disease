import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import os from 'os';
import { predict, trainModel } from './ml.js';
import { getWellnessRecommendations } from './llm.js';
import { generatePdf } from './pdf.js';

// Get local network IP address
const getNetworkIP = () => {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return 'localhost';
};

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());

let dbConnected = false;
let inMemoryPatients = [];
let inMemoryPredictions = [];
let idCounter = 1;

const connectDB = async () => {
    if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('<username>')) {
        console.warn('⚠️ MONGODB_URI not configured. Running in DEMO MODE (in-memory storage).');
        console.log('💡 To enable persistence, add your MongoDB Atlas URI to backend/.env');
        return;
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        dbConnected = true;
        console.log('✅ MongoDB Atlas connected');
    } catch (err) {
        console.error('❌ MongoDB Connection Error:', err.message);
        console.warn('⚡ Continuing in DEMO MODE.');
    }
};

const patientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: Number,
    sex: Number,
    createdAt: { type: Date, default: Date.now }
});

const predictionSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
    data: Object,
    riskScore: Number,
    prediction: Number,
    recommendations: String,
    createdAt: { type: Date, default: Date.now }
});

const Patient = mongoose.model('Patient', patientSchema);
const Prediction = mongoose.model('Prediction', predictionSchema);

app.get('/', (req, res) => {
    res.json({ message: 'CardioAI Alpha API is online', dbMode: dbConnected ? 'Atlas' : 'Demo' });
});

app.post('/api/predict', async (req, res) => {
    try {
        const data = req.body;
        const { prediction, riskScore, featureImportance } = predict(data);
        const recommendations = await getWellnessRecommendations(data, riskScore, featureImportance);

        let predictionId;

        if (dbConnected) {
            const newPrediction = new Prediction({
                patientId: data.patient_id || null,
                data: data,
                riskScore: riskScore,
                prediction: prediction,
                recommendations: recommendations
            });
            await newPrediction.save();
            predictionId = newPrediction._id;
        } else {
            predictionId = `demo_${idCounter++}`;
            inMemoryPredictions.push({
                _id: predictionId,
                patientId: data.patient_id || null,
                data: data,
                riskScore: riskScore,
                prediction: prediction,
                recommendations: recommendations,
                createdAt: new Date()
            });
        }

        res.json({
            prediction_id: predictionId,
            prediction,
            risk_score: Math.round(riskScore * 10) / 10,
            risk_level: riskScore >= 70 ? 'High' : riskScore >= 40 ? 'Moderate' : 'Low',
            feature_importance: featureImportance,
            recommendations
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'System error during prediction' });
    }
});

app.get('/api/patients', async (req, res) => {
    if (dbConnected) {
        const patients = await Patient.find().sort({ createdAt: -1 });
        res.json(patients);
    } else {
        res.json(inMemoryPatients);
    }
});

app.post('/api/patients', async (req, res) => {
    try {
        if (dbConnected) {
            const patient = new Patient(req.body);
            await patient.save();
            res.json({ id: patient._id, message: 'Patient profile created' });
        } else {
            const patient = { _id: `demo_${idCounter++}`, ...req.body, createdAt: new Date() };
            inMemoryPatients.push(patient);
            res.json({ id: patient._id, message: 'Patient profile created (demo mode)' });
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to create patient' });
    }
});

app.get('/api/patients/:id', async (req, res) => {
    try {
        if (dbConnected) {
            const patient = await Patient.findById(req.params.id);
            if (!patient) return res.status(404).json({ error: 'Patient not found' });
            const predictions = await Prediction.find({ patientId: req.params.id }).sort({ createdAt: -1 });
            res.json({ patient, predictions });
        } else {
            const patient = inMemoryPatients.find(p => p._id === req.params.id);
            if (!patient) return res.status(404).json({ error: 'Patient not found' });
            const predictions = inMemoryPredictions.filter(p => p.patientId === req.params.id);
            res.json({ patient, predictions });
        }
    } catch (err) {
        res.status(500).json({ error: 'Query failed' });
    }
});

app.delete('/api/patients/:id', async (req, res) => {
    if (dbConnected) {
        await Prediction.deleteMany({ patientId: req.params.id });
        await Patient.findByIdAndDelete(req.params.id);
    } else {
        inMemoryPatients = inMemoryPatients.filter(p => p._id !== req.params.id);
        inMemoryPredictions = inMemoryPredictions.filter(p => p.patientId !== req.params.id);
    }
    res.json({ message: 'Data purged successfully' });
});

app.get('/api/predictions/:id/pdf', async (req, res) => {
    try {
        let prediction;
        if (dbConnected) {
            prediction = await Prediction.findById(req.params.id);
        } else {
            prediction = inMemoryPredictions.find(p => p._id === req.params.id);
        }

        if (!prediction) return res.status(404).json({ error: 'Report not found' });

        const patientName = req.query.patient_name || 'Anonymous';
        const pdfBuffer = await generatePdf(patientName, prediction, prediction.recommendations);

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=cardioai_report_${req.params.id}.pdf`);
        res.send(pdfBuffer);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Generation failed' });
    }
});

const start = async () => {
    await connectDB();
    trainModel();
    app.listen(PORT, '0.0.0.0', () => {
        const networkIP = getNetworkIP();
        console.log('');
        console.log(`🚀 CardioAI Backend Server Ready!`);
        console.log(`   ➜  Local:   http://localhost:${PORT}`);
        console.log(`   ➜  Network: http://${networkIP}:${PORT}`);
        console.log('');
        console.log(`📱 Mobile Access: Open frontend on http://${networkIP}:5173`);
        console.log('');
    });
};

start();
