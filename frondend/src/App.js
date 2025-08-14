import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StepForm from './components/StepForm/StepForm';
import DailyTracking from './components/DailyTracking/DailyTracking';
import ProgressDashboard from './components/progressDashboard/ProgressDashboard'
import './App.css';
import { FaHeart, FaUsers, FaCalendarAlt, FaChartBar, FaCog } from 'react-icons/fa';

function App() {
  return (
    <Router>
      <nav className="navbar">
        {/* Logo */}
        <div className="navbar-logo">
          <FaHeart className="icon" />
          <span>MindCare</span>
        </div>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-item">
            <FaHeart className="icon" />
            <span>Home</span>
          </Link>
          <Link to="/assessment" className="nav-item">
            <FaUsers className="icon" />
            <span>Assessment</span>
          </Link>
          <Link to="/tracking" className="nav-item">
            <FaCalendarAlt className="icon" />
            <span>Daily Tracking</span>
          </Link>
          <Link to="/progress" className="nav-item">
            <FaChartBar className="icon" />
            <span>Progress</span>
          </Link>
          <Link to="/settings" className="nav-item">
            <FaCog className="icon" />
            <span>Settings</span>
          </Link>
        </div>

        {/* CTA Button */}
        <button className="get-started">Get Started</button>
      </nav>

      {/* Routing Views */}
      <div>
        <Routes>
          <Route path="/" element={<h2 style={{ textAlign: 'center', marginTop: '2rem' }}>Welcome to MindCare</h2>} />
          <Route path="/assessment" element={<StepForm />} />
          <Route path="/tracking" element={<DailyTracking/>} />
          <Route path="/progress" element={<ProgressDashboard/>} />
          <Route path="/settings" element={<h2>Settings Page (Coming Soon)</h2>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
