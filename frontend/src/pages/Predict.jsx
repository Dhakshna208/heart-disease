import { useState, useEffect } from 'react'
import { User, Heart, ArrowRight, ArrowLeft, Download, RefreshCw, Bot, BarChart3, CheckCircle } from 'lucide-react'

const initialForm = {
    age: 55, sex: 1, cp: 0, trestbps: 120, chol: 200, fbs: 0,
    restecg: 0, thalach: 150, exang: 0, oldpeak: 0, slope: 1, ca: 0, thal: 2,
    patient_id: '', patient_name: ''
}

const featureLabels = {
    cp: 'Chest Pain', thalach: 'Heart Rate', oldpeak: 'Heart Stress',
    ca: 'Blood Vessels', thal: 'Blood Flow', age: 'Age', exang: 'Exercise Pain',
    slope: 'Heart Response', sex: 'Gender', chol: 'Cholesterol',
    trestbps: 'Blood Pressure', restecg: 'Heart Rhythm', fbs: 'Blood Sugar'
}

function Predict() {
    const [form, setForm] = useState(initialForm)
    const [loading, setLoading] = useState(false)
    const [result, setResult] = useState(null)
    const [step, setStep] = useState(1)
    const [patients, setPatients] = useState([])
    const [useExisting, setUseExisting] = useState(false)

    useEffect(() => { fetchPatients() }, [])

    const fetchPatients = async () => {
        try {
            const res = await fetch('/api/patients')
            setPatients(await res.json())
        } catch (err) { console.error(err) }
    }

    const handleChange = (e) => {
        const { name, value, type } = e.target
        setForm(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) : value }))
    }

    const handlePatientSelect = (e) => {
        const id = e.target.value
        setForm(prev => ({ ...prev, patient_id: id }))
        if (id) {
            const patient = patients.find(p => p._id === id)
            if (patient) {
                setForm(prev => ({
                    ...prev,
                    patient_name: patient.name,
                    age: patient.age || prev.age,
                    sex: patient.sex !== undefined ? patient.sex : prev.sex
                }))
            }
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.patient_name.trim()) {
            alert('Please enter a patient name')
            return
        }
        setLoading(true)
        setResult(null)

        try {
            let patientId = form.patient_id
            if (!patientId) {
                const patientRes = await fetch('/api/patients', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: form.patient_name, age: form.age, sex: form.sex })
                })
                const patientData = await patientRes.json()
                patientId = patientData.id
            }

            const res = await fetch('/api/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, patient_id: patientId })
            })
            const data = await res.json()
            setResult(data)
            setStep(3)
            fetchPatients()
        } catch (err) {
            alert('Could not connect to server.')
        } finally {
            setLoading(false)
        }
    }

    const downloadPdf = () => {
        if (!result?.prediction_id) return
        window.open(`/api/predictions/${result.prediction_id}/pdf?patient_name=${encodeURIComponent(form.patient_name)}`)
    }

    const startNew = () => {
        setResult(null)
        setStep(1)
        setForm(initialForm)
        setUseExisting(false)
    }

    return (
        <div className="container fade-in">
            <div className="hero">
                <h1 className="hero-title">Heart Health Check</h1>
                <p className="hero-subtitle">Answer simple questions to understand your heart disease risk</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {[1, 2, 3].map(s => (
                    <div key={s} style={{
                        width: '40px', height: '40px', borderRadius: '50%',
                        background: step >= s ? 'var(--accent)' : 'var(--border)',
                        color: step >= s ? 'white' : 'var(--text-secondary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 600, transition: 'all 0.2s'
                    }}>{s}</div>
                ))}
            </div>

            <form onSubmit={handleSubmit}>
                {step === 1 && (
                    <div className="card fade-in">
                        <h2 className="card-title"><User size={20} /> Patient Information</h2>

                        {patients.length > 0 && (
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                                    <input type="checkbox" checked={useExisting} onChange={(e) => {
                                        setUseExisting(e.target.checked)
                                        if (!e.target.checked) setForm(prev => ({ ...prev, patient_id: '', patient_name: '' }))
                                    }} />
                                    <span style={{ fontSize: '0.9rem' }}>Select existing patient</span>
                                </label>
                            </div>
                        )}

                        {useExisting && patients.length > 0 ? (
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Select Patient *</label>
                                <select value={form.patient_id} onChange={handlePatientSelect} required>
                                    <option value="">-- Choose a patient --</option>
                                    {patients.map(p => (
                                        <option key={p._id} value={p._id}>{p.name} ({p.age} yrs)</option>
                                    ))}
                                </select>
                            </div>
                        ) : (
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Patient Name *</label>
                                <input type="text" name="patient_name" value={form.patient_name} onChange={handleChange} placeholder="Enter full name" required />
                            </div>
                        )}

                        <div className="form-grid">
                            <div className="form-group">
                                <label>Age *</label>
                                <input type="number" name="age" value={form.age} onChange={handleChange} min="1" max="120" required />
                            </div>
                            <div className="form-group">
                                <label>Gender *</label>
                                <select name="sex" value={form.sex} onChange={handleChange}>
                                    <option value={1}>Male</option>
                                    <option value={0}>Female</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Blood Pressure</label>
                                <input type="number" name="trestbps" value={form.trestbps} onChange={handleChange} />
                                <small>Normal: ~120 mm Hg</small>
                            </div>
                            <div className="form-group">
                                <label>Cholesterol</label>
                                <input type="number" name="chol" value={form.chol} onChange={handleChange} />
                                <small>Normal: below 200</small>
                            </div>
                            <div className="form-group">
                                <label>Blood Sugar</label>
                                <select name="fbs" value={form.fbs} onChange={handleChange}>
                                    <option value={0}>Normal</option>
                                    <option value={1}>High</option>
                                </select>
                            </div>
                        </div>
                        <button type="button" className="btn" style={{ width: '100%', marginTop: '1rem' }} onClick={() => {
                            if (!form.patient_name.trim() && !form.patient_id) {
                                alert('Please enter a patient name')
                                return
                            }
                            setStep(2)
                        }}>
                            Continue <ArrowRight size={18} />
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="card fade-in">
                        <h2 className="card-title"><Heart size={20} /> Heart Details for {form.patient_name}</h2>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Chest Pain Type</label>
                                <select name="cp" value={form.cp} onChange={handleChange}>
                                    <option value={3}>No pain</option>
                                    <option value={2}>Non-heart related</option>
                                    <option value={1}>Unusual</option>
                                    <option value={0}>During activity</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Max Heart Rate</label>
                                <input type="number" name="thalach" value={form.thalach} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>Exercise Pain?</label>
                                <select name="exang" value={form.exang} onChange={handleChange}>
                                    <option value={0}>No</option>
                                    <option value={1}>Yes</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Heart Rhythm</label>
                                <select name="restecg" value={form.restecg} onChange={handleChange}>
                                    <option value={0}>Normal</option>
                                    <option value={1}>Minor issue</option>
                                    <option value={2}>Enlarged</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Stress Level</label>
                                <input type="number" name="oldpeak" value={form.oldpeak} onChange={handleChange} step="0.1" min="0" />
                            </div>
                            <div className="form-group">
                                <label>Heart Response</label>
                                <select name="slope" value={form.slope} onChange={handleChange}>
                                    <option value={2}>Healthy</option>
                                    <option value={1}>Concern</option>
                                    <option value={0}>Attention</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Blood Vessels</label>
                                <select name="ca" value={form.ca} onChange={handleChange}>
                                    <option value={0}>Clear</option>
                                    <option value={1}>1 affected</option>
                                    <option value={2}>2 affected</option>
                                    <option value={3}>3+ affected</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Blood Flow</label>
                                <select name="thal" value={form.thal} onChange={handleChange}>
                                    <option value={2}>Normal</option>
                                    <option value={1}>Reduced</option>
                                    <option value={3}>Limited</option>
                                </select>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>
                                <ArrowLeft size={18} /> Back
                            </button>
                            <button type="submit" className="btn" style={{ flex: 2 }} disabled={loading}>
                                {loading ? 'Analyzing...' : <><Heart size={18} /> Get Results</>}
                            </button>
                        </div>
                    </div>
                )}

                {step === 3 && result && (
                    <div className="fade-in">
                        <div className="card" style={{ textAlign: 'center' }}>
                            <h2 className="card-title" style={{ justifyContent: 'center' }}>Results for {form.patient_name}</h2>
                            <div className="risk-score-display">
                                <div className="risk-circle" style={{
                                    color: result.risk_level === 'High' ? 'var(--danger)' :
                                        result.risk_level === 'Moderate' ? 'var(--warning)' : 'var(--success)'
                                }}>{result.risk_score}%</div>
                                <div className="risk-label" style={{
                                    color: result.risk_level === 'High' ? 'var(--danger)' :
                                        result.risk_level === 'Moderate' ? 'var(--warning)' : 'var(--success)'
                                }}>
                                    {result.risk_level === 'High' ? 'Higher Risk - See a doctor' :
                                        result.risk_level === 'Moderate' ? 'Moderate Risk' : 'Lower Risk'}
                                </div>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                                <CheckCircle size={14} /> Saved to patient record
                            </p>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}>
                                <button type="button" onClick={downloadPdf} className="btn btn-secondary">
                                    <Download size={18} /> PDF
                                </button>
                                <button type="button" onClick={startNew} className="btn">
                                    <RefreshCw size={18} /> New Check
                                </button>
                            </div>
                        </div>

                        <div className="card">
                            <h2 className="card-title"><Bot size={20} /> AI Health Advice</h2>
                            <div className="recommendations">{result.recommendations}</div>
                        </div>

                        <div className="card">
                            <h2 className="card-title"><BarChart3 size={20} /> Key Factors</h2>
                            <div className="feature-importance-list">
                                {Object.entries(result.feature_importance).slice(0, 5).map(([name, value]) => (
                                    <div key={name} className="feature-row">
                                        <div className="feature-meta">
                                            <span>{featureLabels[name] || name}</span>
                                            <span>{(value * 100).toFixed(1)}%</span>
                                        </div>
                                        <div className="progress-bg">
                                            <div className="progress-fill" style={{ width: `${value * 100}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </form>
        </div>
    )
}

export default Predict
