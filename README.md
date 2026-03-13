# 🫀 CardioAI - Heart Disease Prediction System

<div align="center">

![CardioAI](https://img.shields.io/badge/CardioAI-Heart%20Health-DC143C?style=for-the-badge&logo=heart&logoColor=white)
![React](https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=flat-square&logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)
![ML](https://img.shields.io/badge/ML-Random%20Forest-FF6F00?style=flat-square)

**An AI-powered web application for heart disease risk prediction with personalized health recommendations**

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌲 **Random Forest ML Model** | 100 decision trees trained on medical data with **88.6% accuracy** |
| 🤖 **AI Health Advisor** | Personalized recommendations powered by **Groq LLM (Llama 3.3 70B)** |
| 📊 **Feature Importance** | Visual breakdown of which health factors impact your risk score |
| 👤 **Patient Records** | Track health checks over time with **MongoDB Atlas** |
| 📄 **PDF Reports** | Download professional medical reports for your records |
| 🎨 **Modern UI** | Clean red/white theme with step-by-step wizard interface |
| 📱 **Mobile Accessible** | Access from any device on the same network |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **MongoDB Atlas account** (free tier works) - [Sign up here](https://www.mongodb.com/atlas)
- **Groq API key** (free) - [Get your key](https://console.groq.com)

### Installation

```bash
# Clone/download the project
cd "ai desease prediction using sckikit"

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Configuration

Create or edit `backend/.env` with your credentials:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/cardioai
GROQ_API_KEY=gsk_your-api-key-here
PORT=8000
```

### Running the App

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

Open **http://localhost:5173** in your browser.

---

## 📱 Mobile Access

Want to access CardioAI from your mobile phone? Here's how:

### Option 1: Same Wi-Fi Network
1. Connect your phone and laptop to the same Wi-Fi network
2. Find your laptop's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```
3. Look for the **IPv4 Address** (e.g., `192.168.1.100`)
4. Start the frontend with `npm run dev`
5. On your phone, open: `http://YOUR_IP:5173`

### Option 2: Mobile Hotspot
If your phone is providing the hotspot:
1. Connect your laptop to your phone's hotspot
2. Run `ipconfig` on the laptop to get its IP
3. On your phone's browser, go to: `http://LAPTOP_IP:5173`

**Example:** `http://192.168.132.153:5173`

> **Note:** The Vite config is already set up with `host: '0.0.0.0'` to allow network access.

---

## 🗂️ Project Structure

```
cardioai/
├── 📁 backend/
│   ├── server.js          # Express API server & routes
│   ├── ml.js              # Random Forest model (training + prediction)
│   ├── llm.js             # Groq AI integration for recommendations
│   ├── pdf.js             # PDF report generator
│   ├── .env               # Environment variables (secrets)
│   └── data/
│       └── heart.csv      # Training dataset (250+ patients)
│
├── 📁 frontend/
│   ├── vite.config.js     # Vite configuration (proxy, network access)
│   └── src/
│       ├── App.jsx        # Main app with React Router
│       ├── index.css      # Global styles (red/white theme)
│       └── pages/
│           ├── Home.jsx       # Landing page
│           ├── Predict.jsx    # Health check wizard & results
│           └── Patients.jsx   # Patient records management
│
├── ARCHITECTURE.txt       # Detailed system documentation
├── inputs.md              # 10 sample test inputs
├── clear_database.bat     # Reset MongoDB data
└── README.md              # This file
```

---

## 🔬 How It Works

```
┌─────────────┐    ┌─────────────┐    ┌─────────────────────────┐
│   User      │    │  Frontend   │    │        Backend          │
│  (Browser)  │───▶│  (React)    │───▶│  (Node.js + Express)    │
└─────────────┘    └─────────────┘    └───────────┬─────────────┘
                                                   │
                          ┌────────────────────────┼────────────────────────┐
                          ▼                        ▼                        ▼
                   ┌─────────────┐          ┌─────────────┐          ┌─────────────┐
                   │  ML Model   │          │  Groq LLM   │          │  MongoDB    │
                   │  (ml.js)    │          │  (llm.js)   │          │  Atlas      │
                   └─────────────┘          └─────────────┘          └─────────────┘
                   Risk Score: 67%          Health Advice:           Patient Data
                   Feature Importance       Diet, Exercise           History
```

### Step-by-Step Flow:

1. **User enters health data** → 13 medical factors (age, BP, cholesterol, etc.)
2. **Random Forest analyzes** → 100 decision trees vote on risk level
3. **Risk score calculated** → 0-100% with feature importance breakdown
4. **AI generates advice** → Personalized diet, exercise, lifestyle tips
5. **Results saved** → Linked to patient's profile in MongoDB

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | React 18 + Vite | Modern, fast UI |
| **Styling** | Custom CSS | Red/white healthcare theme |
| **Icons** | Lucide React | Professional icon set |
| **Backend** | Node.js + Express | REST API server |
| **ML Model** | Random Forest (Custom) | Heart disease prediction |
| **AI Advisor** | Groq + Llama 3.3 70B | Personalized health advice |
| **Database** | MongoDB Atlas | Patient records & history |
| **PDF** | PDFKit | Medical report generation |

---

## 🧪 Testing

### Sample Test Inputs

See `inputs.md` for 10 diverse patient profiles covering:
- ✅ Low risk (healthy individuals)
- ⚠️ Moderate risk (some concerns)
- ❌ High risk (multiple risk factors)

### Quick Test

1. Start both servers (backend & frontend)
2. Go to **Check My Heart**
3. Enter sample data from `inputs.md`
4. View results and AI recommendations

---

## 🔧 Utilities

| Tool | Command/Action | Description |
|------|----------------|-------------|
| **Clear Database** | Double-click `clear_database.bat` | Resets all patient data |
| **Backend Logs** | View terminal running backend | Debug API issues |
| **Browser Console** | Press F12 in browser | Debug frontend issues |

---

## 📊 Model Details

### Random Forest Configuration
- **Trees:** 100 decision trees
- **Max Depth:** 8 levels
- **Accuracy:** 88.6% on test data
- **Features:** 13 medical indicators

### Input Features

| Feature | Description | Range |
|---------|-------------|-------|
| `age` | Patient age | 20-80 |
| `sex` | Gender (Male=1, Female=0) | 0-1 |
| `cp` | Chest pain type | 0-3 |
| `trestbps` | Resting blood pressure | 90-200 |
| `chol` | Cholesterol level | 100-400 |
| `fbs` | Fasting blood sugar > 120 | 0-1 |
| `restecg` | ECG results | 0-2 |
| `thalach` | Maximum heart rate | 70-210 |
| `exang` | Exercise-induced chest pain | 0-1 |
| `oldpeak` | ST depression | 0-6 |
| `slope` | Heart rate slope | 0-2 |
| `ca` | Major vessels blocked | 0-4 |
| `thal` | Blood flow type | 0-3 |

---

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/cardioai` |
| `GROQ_API_KEY` | Groq API key for LLM | `gsk_xxxxxxxx` |
| `PORT` | Backend server port | `8000` |

---

## 📝 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/predict` | Submit health data, get prediction |
| `GET` | `/api/patients` | List all patients |
| `GET` | `/api/patients/:id` | Get patient details with history |
| `DELETE` | `/api/patients/:id` | Delete a patient |
| `GET` | `/api/pdf/:predictionId` | Download PDF report |

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Frontend won't load** | Check if `npm run dev` is running in frontend folder |
| **Backend errors** | Verify `.env` file has correct MongoDB URI and Groq key |
| **Can't access from mobile** | Make sure both devices are on same network, check firewall |
| **Groq API errors** | Verify API key is valid at console.groq.com |
| **MongoDB connection failed** | Check network access in MongoDB Atlas (allow your IP) |

---

## 👨‍💻 Author

**Saranya** - Heart Disease Prediction Project

---

## 📄 License

This project is for educational purposes.

---

<div align="center">

**Made with ❤️ for better heart health**

</div>
