import { Link } from 'react-router-dom'
import { Heart, Brain, FileText, AlertTriangle } from 'lucide-react'

function Home() {
    return (
        <div className="container fade-in">
            <div className="hero">
                <h1 className="hero-title">HEART AI</h1>
                <p className="hero-subtitle">
                    Check your heart health in minutes with our AI-powered analysis
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/predict" className="btn">
                        <Heart size={18} /> Check My Heart
                    </Link>
                    <Link to="/patients" className="btn btn-secondary">
                        <FileText size={18} /> My Records
                    </Link>
                </div>
            </div>

            <div className="features-grid">
                <div className="card">
                    <div style={{ color: 'var(--accent)', marginBottom: '0.75rem' }}>
                        <Heart size={32} />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Smart Analysis</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Our AI analyzes 13 health factors to understand your heart health.
                    </p>
                </div>

                <div className="card">
                    <div style={{ color: 'var(--accent)', marginBottom: '0.75rem' }}>
                        <Brain size={32} />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Personal Advice</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Get personalized food, exercise, and lifestyle recommendations.
                    </p>
                </div>

                <div className="card">
                    <div style={{ color: 'var(--accent)', marginBottom: '0.75rem' }}>
                        <FileText size={32} />
                    </div>
                    <h3 style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Track Progress</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        Save results and download PDF reports for your doctor.
                    </p>
                </div>
            </div>

            <div className="card" style={{ textAlign: 'center', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <AlertTriangle size={16} style={{ color: 'var(--warning)' }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: 0 }}>
                    Always consult a doctor for accurate medical advice.
                </p>
            </div>
        </div>
    )
}

export default Home
