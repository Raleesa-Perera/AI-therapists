import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import './ProgressDashboard.css';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ProgressDashboard() {
  const [checkins, setCheckinData] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem("checkins");
    if (raw) {
      const parsed = JSON.parse(raw);
      setCheckinData(parsed);
    }
  }, []);

  // Calculate stats
  const avgMood = checkins.length > 0 ? (
    checkins.reduce((sum, d) => sum + Number(d.mood), 0) / checkins.length
  ).toFixed(1) : '-';

  const avgSleep = checkins.length > 0 ? (
    checkins.reduce((sum, d) => sum + Number(d.sleepHours), 0) / checkins.length
  ).toFixed(1) : '-';

  const avgEnergy = checkins.length > 0 ? (
    checkins.reduce((sum, d) => sum + Number(d.energy), 0) / checkins.length
  ).toFixed(1) : '-';

  const streak = checkins.length;

  // Prepare chart data
  const chartData = {
    labels: checkins.map(d => d.date),
    datasets: [
      {
        label: 'Mood Score',
        data: checkins.map(d => d.mood),
        borderColor: '#3b82f6',
        backgroundColor: '#bfdbfe',
        fill: true,
      },
    ],
  };

  return (
    <div className="dashboard">
      {/* Overview Cards */}
      <div className="card-grid">
        <div className="card">Average Mood: <strong>{avgMood}/5</strong></div>
        <div className="card">Sleep Average: <strong>{avgSleep}h</strong></div>
        <div className="card">Energy Level: <strong>{avgEnergy}/5</strong></div>
        <div className="card">Tracking Streak: <strong>{streak}</strong> days</div>
      </div>

      {/* Wellbeing Assessment */}
      <div className="wellbeing">
        <h3>Wellbeing Assessment</h3>
        <div className="wellbeing-stats">
          <p>Low mood days: <strong>{checkins.filter(d => d.mood <= 2).length}/{checkins.length}</strong></p>
          <p>High stress days: <strong>{checkins.filter(d => d.stress >= 4).length}/{checkins.length}</strong></p>
          <p>Poor sleep days: <strong>{checkins.filter(d => d.sleepQuality <= 2).length}/{checkins.length}</strong></p>
          <span className="risk-level">{
            checkins.filter(d => d.mood <= 2 || d.sleepQuality <= 2 || d.stress >= 4).length > 3
              ? "HIGH"
              : "MEDIUM"
          }</span>
        </div>
      </div>

      {/* Mood Trend Chart */}
      <div className="chart-container">
        <h4>Mood Trend (Last 30 Days)</h4>
        <Line data={chartData} />
      </div>
    </div>
  );
}
