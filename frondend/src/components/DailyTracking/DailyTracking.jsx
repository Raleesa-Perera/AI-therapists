import React, { useState } from 'react';
import './DailyTracking.css';

function DailyTracking() {
  const [mood, setMood] = useState(3);
  const [sleepHours, setSleepHours] = useState(7);
  const [sleepQuality, setSleepQuality] = useState('Good');
  const [stress, setStress] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [activities, setActivities] = useState([]);
  const [notes, setNotes] = useState('');


  const wellnessOptions = [
    'Meditation/Mindfulness', 'Exercise', 'Journaling', 'Social Connection',
    'Time in Nature', 'Creative Activity', 'Reading', 'Therapy Session'
  ];

  const toggleActivity = (activity) => {
    setActivities(prev =>
      prev.includes(activity)
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      date: new Date().toISOString().split('T')[0],
      mood,
      sleepHours,
      sleepQuality,
      stress,
      energy,
      activities,
      notes,
    };
    console.log('Daily Entry:', data);

    const existing = JSON.parse(localStorage.getItem("checkins")) || [];
    existing.push(data);
    localStorage.setItem("checkins", JSON.stringify(existing));
    
    alert('Check-in submitted!');
  };

  return (
    <div className="tracking-page">
      <h2 className="page-title">📅 Daily Check-In</h2>
      <p className="date">{new Date().toDateString()}</p>

      <form className="tracking-form" onSubmit={handleSubmit}>
        {/* Mood */}
        <div className="card">
          <h3>❤️ How are you feeling today?</h3>
          <label>Rate your overall mood</label>
          <input
            type="range"
            min="1"
            max="5"
            value={mood}
            onChange={(e) => setMood(Number(e.target.value))}
          />
          <div className="range-labels">
            <span>Very Low</span>
            <span>Neutral</span>
            <span>Excellent</span>
          </div>
        </div>

        {/* Sleep & Rest */}
        <div className="card">
          <h3>🛌 Sleep & Rest</h3>
          <label>Hours of sleep: {sleepHours}</label>
          <input
            type="range"
            min="0"
            max="12"
            value={sleepHours}
            onChange={(e) => setSleepHours(Number(e.target.value))}
          />
          <div className="sleep-quality">
            <label>Sleep quality:</label>
            {['Poor', 'Fair', 'Good', 'Excellent'].map(q => (
              <label key={q} className="radio-label">
                <input
                  type="radio"
                  name="sleepQuality"
                  value={q}
                  checked={sleepQuality === q}
                  onChange={(e) => setSleepQuality(e.target.value)}
                />
                {q} {q === 'Poor' ? ' - restless/nightmares' :
                    q === 'Fair' ? ' - some interruptions' :
                    q === 'Good' ? ' - mostly restful' :
                    ' - very refreshing'}
              </label>
            ))}
          </div>
        </div>

        {/* Stress & Energy */}
        <div className="card">
          <h3>⚡ Stress & Energy Levels</h3>
          <label>Stress Level: {stress}/5</label>
          <input
            type="range"
            min="1"
            max="5"
            value={stress}
            onChange={(e) => setStress(Number(e.target.value))}
          />
          <label>Energy Level: {energy}/5</label>
          <input
            type="range"
            min="1"
            max="5"
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
          />
        </div>

        {/* Wellness Activities */}
        <div className="card">
          <h3>🌿 Wellness Activities</h3>
          <label>What activities did you do for your wellbeing today?</label>
          <div className="activities">
            {wellnessOptions.map((activity) => (
              <button
                type="button"
                key={activity}
                className={`activity-btn ${activities.includes(activity) ? 'active' : ''}`}
                onClick={() => toggleActivity(activity)}
              >
                {activity}
              </button>
            ))}
          </div>
        </div>

        {/* Additional Notes */}
        <div className="card">
        <h3>📝 Additional Notes</h3>
        <label>Any other thoughts or observations about your day?</label>
        <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Share any thoughts, feelings, or experiences from today..."
            rows={4}
            style={{ width: '100%', padding: '10px', marginTop: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        </div>


        <button type="submit" className="submit-btn">Save Check-In</button>
      </form>
    </div>
  );
}

export default DailyTracking;
