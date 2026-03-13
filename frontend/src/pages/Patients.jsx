import { useState, useEffect } from 'react'
import { User, Heart, ArrowRight, ArrowLeft, Download, RefreshCw, Bot, BarChart3, CheckCircle, UserPlus, Trash2, Eye } from 'lucide-react'

function Patients() {
    const [patients, setPatients] = useState([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)
    const [form, setForm] = useState({ name: '', age: 45, sex: 1 })
    const [selectedPatient, setSelectedPatient] = useState(null)

    useEffect(() => { fetchPatients() }, [])

    const fetchPatients = async () => {
        try {
            const res = await fetch('/api/patients')
            setPatients(await res.json())
        } finally { setLoading(false) }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        await fetch('/api/patients', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        })
        setShowModal(false)
        setForm({ name: '', age: 45, sex: 1 })
        fetchPatients()
    }

    const viewPatient = async (id) => {
        const res = await fetch(`/api/patients/${id}`)
        setSelectedPatient(await res.json())
    }

    const deletePatient = async (id) => {
        if (!confirm('Delete this patient and all their records?')) return
        await fetch(`/api/patients/${id}`, { method: 'DELETE' })
        fetchPatients()
        setSelectedPatient(null)
    }

    return (
        <div className="container fade-in">
            <div className="hero">
                <h1 className="hero-title">Health Records</h1>
                <p className="hero-subtitle">Manage patients and view their heart health history</p>
                <button className="btn" onClick={() => setShowModal(true)}>
                    <UserPlus size={18} /> Add Patient
                </button>
            </div>

            {loading ? (
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Loading...</p>
            ) : patients.length === 0 ? (
                <div className="card" style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>No patients yet. Add your first patient to get started.</p>
                </div>
            ) : (
                <div className="patient-grid">
                    {patients.map(p => (
                        <div key={p._id} className="card">
                            <h3 style={{ marginBottom: '0.25rem' }}>{p.name}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
                                {p.age} years • {p.sex === 1 ? 'Male' : 'Female'}
                            </p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button className="btn" style={{ flex: 1, padding: '0.5rem' }} onClick={() => viewPatient(p._id)}>
                                    <Eye size={16} /> View
                                </button>
                                <button className="btn btn-secondary" style={{ padding: '0.5rem' }} onClick={() => deletePatient(p._id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="card modal" onClick={e => e.stopPropagation()}>
                        <h2 className="card-title"><UserPlus size={20} /> Add New Patient</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label>Full Name *</label>
                                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div className="form-group">
                                    <label>Age</label>
                                    <input type="number" value={form.age} onChange={e => setForm({ ...form, age: parseInt(e.target.value) })} required />
                                </div>
                                <div className="form-group">
                                    <label>Gender</label>
                                    <select value={form.sex} onChange={e => setForm({ ...form, sex: parseInt(e.target.value) })}>
                                        <option value={1}>Male</option>
                                        <option value={0}>Female</option>
                                    </select>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn" style={{ flex: 1 }}>Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {selectedPatient && (
                <div className="modal-overlay" onClick={() => setSelectedPatient(null)}>
                    <div className="card modal" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
                        <h2 className="card-title"><User size={20} /> {selectedPatient.patient.name}</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                            {selectedPatient.patient.age} years • {selectedPatient.patient.sex === 1 ? 'Male' : 'Female'}
                        </p>

                        <h3 style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                            <Heart size={14} style={{ marginRight: '0.25rem' }} /> Health Check History
                        </h3>
                        {selectedPatient.predictions.length === 0 ? (
                            <p style={{ color: 'var(--text-secondary)' }}>No health checks recorded yet.</p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {selectedPatient.predictions.map(pred => (
                                    <div key={pred._id} style={{
                                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                        padding: '0.75rem', background: 'var(--bg-primary)', borderRadius: '8px'
                                    }}>
                                        <div>
                                            <div style={{ fontWeight: 600 }}>{pred.riskScore?.toFixed(1) || 'N/A'}% Risk</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                                                {new Date(pred.createdAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <span style={{
                                            padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600,
                                            background: pred.riskScore >= 70 ? '#fef2f2' : pred.riskScore >= 40 ? '#fff7ed' : '#f0fdf4',
                                            color: pred.riskScore >= 70 ? 'var(--danger)' : pred.riskScore >= 40 ? 'var(--warning)' : 'var(--success)'
                                        }}>
                                            {pred.riskScore >= 70 ? 'High' : pred.riskScore >= 40 ? 'Moderate' : 'Low'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                        <button className="btn" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setSelectedPatient(null)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Patients
