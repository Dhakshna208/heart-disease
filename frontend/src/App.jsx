import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { Heart, Home as HomeIcon, ClipboardList } from 'lucide-react'
import Home from './pages/Home'
import Predict from './pages/Predict'
import Patients from './pages/Patients'
import './index.css'

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <nav className="navbar">
                    <div className="navbar-content">
                        <NavLink to="/" className="logo">
                            <Heart size={24} fill="currentColor" /> CardioAI
                        </NavLink>
                        <div className="nav-links">
                            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                                <HomeIcon size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Home
                            </NavLink>
                            <NavLink to="/predict" className={({ isActive }) => isActive ? 'active' : ''}>
                                <Heart size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Check
                            </NavLink>
                            <NavLink to="/patients" className={({ isActive }) => isActive ? 'active' : ''}>
                                <ClipboardList size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} /> Records
                            </NavLink>
                        </div>
                    </div>
                </nav>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/predict" element={<Predict />} />
                    <Route path="/patients" element={<Patients />} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App
