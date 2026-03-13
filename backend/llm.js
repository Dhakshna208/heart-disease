import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

const GROQ_API_KEY = process.env.GROQ_API_KEY || '';

export async function getWellnessRecommendations(patientData, riskScore, featureImportance) {
    if (!GROQ_API_KEY || GROQ_API_KEY.includes('your_groq')) {
        console.log('⚠️ Groq API key not configured, using fallback recommendations');
        return generateFallbackRecommendations(patientData, riskScore);
    }

    try {
        const groq = new Groq({ apiKey: GROQ_API_KEY });

        const topFactors = Object.entries(featureImportance).slice(0, 5);
        const factorsText = topFactors.map(([k, v]) => `${getReadableName(k)}: ${(v * 100).toFixed(1)}%`).join(', ');

        const prompt = `You are a friendly health advisor explaining heart disease risk to a regular person (not a doctor).

PATIENT INFORMATION:
- Age: ${patientData.age} years old
- Gender: ${patientData.sex === 1 ? 'Male' : 'Female'}
- Blood Pressure: ${patientData.trestbps} mm Hg ${patientData.trestbps > 130 ? '(elevated)' : '(normal)'}
- Cholesterol: ${patientData.chol} mg/dL ${patientData.chol > 200 ? '(high)' : '(normal)'}
- Maximum Heart Rate: ${patientData.thalach} bpm
- Chest Pain: ${getChestPainType(patientData.cp)}
- Exercise Chest Pain: ${patientData.exang === 1 ? 'Yes' : 'No'}
- Blood Sugar: ${patientData.fbs === 1 ? 'Higher than normal' : 'Normal'}

RISK ASSESSMENT:
- Heart Disease Risk Score: ${riskScore.toFixed(1)}%
- Risk Level: ${riskScore >= 70 ? 'HIGH - Please see a doctor soon' : riskScore >= 40 ? 'MODERATE - Lifestyle changes recommended' : 'LOW - Keep up the healthy habits!'}
- Key Factors: ${factorsText}

Please provide a helpful, easy-to-understand wellness plan with:

1. **What This Means** - Explain their risk in simple words (2-3 sentences)

2. **Food Recommendations** - 4-5 specific foods to eat more of and foods to avoid

3. **Exercise Plan** - Simple activities they can start today (consider their age: ${patientData.age})

4. **Lifestyle Tips** - 3-4 daily habits that help the heart

5. **Warning Signs** - When they should see a doctor immediately

Use simple language. Avoid medical jargon. Be encouraging and supportive.`;

        console.log('🤖 Calling Groq API for personalized recommendations...');

        const response = await groq.chat.completions.create({
            model: 'llama-3.3-70b-versatile',
            messages: [{ role: 'user', content: prompt }],
            max_tokens: 1000,
            temperature: 0.7
        });

        console.log('✅ AI recommendations generated successfully');
        let content = response.choices[0].message.content;
        content = content.replace(/\*\*/g, '').replace(/##/g, '•').replace(/###/g, '').replace(/\*/g, '');
        return content;
    } catch (err) {
        console.error('❌ Groq API Error:', err.message);
        return generateFallbackRecommendations(patientData, riskScore);
    }
}

function getReadableName(key) {
    const names = {
        age: 'Age',
        sex: 'Gender',
        cp: 'Chest Pain Type',
        trestbps: 'Blood Pressure',
        chol: 'Cholesterol',
        fbs: 'Blood Sugar',
        restecg: 'Heart Rhythm',
        thalach: 'Heart Rate',
        exang: 'Exercise Pain',
        oldpeak: 'Heart Stress',
        slope: 'Heart Response',
        ca: 'Blood Vessels',
        thal: 'Blood Flow'
    };
    return names[key] || key;
}

function getChestPainType(cp) {
    const types = {
        0: 'Typical chest pain during activity',
        1: 'Unusual chest discomfort',
        2: 'Non-heart related pain',
        3: 'No chest pain'
    };
    return types[cp] || 'Unknown';
}

function generateFallbackRecommendations(patientData, riskScore) {
    let recommendations = [];

    if (riskScore >= 70) {
        recommendations.push('## ⚠️ Important: Your Risk is Elevated\n');
        recommendations.push('Your results show a higher chance of heart problems. **Please schedule an appointment with your doctor soon.** This is not an emergency, but it\'s important to get checked.\n');
    } else if (riskScore >= 40) {
        recommendations.push('## 📊 Moderate Risk Detected\n');
        recommendations.push('Your heart health could use some attention. The good news? Small changes can make a big difference!\n');
    } else {
        recommendations.push('## ✅ Looking Good!\n');
        recommendations.push('Your heart health looks promising! Keep doing what you\'re doing, and consider these tips to stay healthy.\n');
    }

    recommendations.push('---\n');
    recommendations.push('## 🍎 Foods That Help Your Heart\n');

    if (patientData.chol > 200) {
        recommendations.push('Your cholesterol is a bit high. Try these changes:\n');
        recommendations.push('- **Eat more**: Oatmeal, beans, nuts, olive oil, fatty fish (salmon, tuna)\n');
        recommendations.push('- **Eat less**: Fried foods, butter, red meat, processed snacks\n');
    } else {
        recommendations.push('- Enjoy colorful vegetables and fruits daily\n');
        recommendations.push('- Choose whole grains over white bread and pasta\n');
        recommendations.push('- Include fish twice a week\n');
    }

    recommendations.push('\n## 🏃 Simple Exercise Ideas\n');

    if (patientData.age > 60) {
        recommendations.push('- Take a 20-30 minute walk every day\n');
        recommendations.push('- Try gentle stretching or yoga\n');
        recommendations.push('- Swim or do water exercises (easy on joints)\n');
    } else {
        recommendations.push('- Walk briskly for 30 minutes, 5 days a week\n');
        recommendations.push('- Take the stairs instead of elevator\n');
        recommendations.push('- Try cycling, dancing, or any activity you enjoy\n');
    }

    recommendations.push('\n## 💪 Daily Habits for a Healthy Heart\n');

    if (patientData.trestbps > 130) {
        recommendations.push('- Reduce salt in your food (aim for less than 1 teaspoon daily)\n');
        recommendations.push('- Practice deep breathing or meditation to reduce stress\n');
    }

    recommendations.push('- Get 7-8 hours of sleep each night\n');
    recommendations.push('- Don\'t smoke (or quit if you do)\n');
    recommendations.push('- Limit alcohol to one drink per day\n');
    recommendations.push('- Check your blood pressure regularly\n');

    recommendations.push('\n## 🚨 See a Doctor If You Experience\n');
    recommendations.push('- Chest pain or pressure that doesn\'t go away\n');
    recommendations.push('- Shortness of breath during normal activities\n');
    recommendations.push('- Dizziness or fainting\n');
    recommendations.push('- Unusual fatigue that lasts for days\n');
    recommendations.push('- Swelling in your legs, ankles, or feet\n');

    return recommendations.join('');
}
