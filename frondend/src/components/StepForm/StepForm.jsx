import React, { useState } from 'react';
import QuestionCard from '../QuestionCard/QuestionCard';
import axios from 'axios';
import './StepForm.css';


const questions = [
  { key: "mood", label: "How would you describe your current mood most days?", options: [
    "Very low, often feeling hopeless",
    "Generally low, struggling to feel positive",
    "Neutral, neither particularly good nor bad",
    "Generally good, with occasional low moments",
    "Very good, feeling optimistic most days"
  ]},
  { key: "sleep", label: "How well are you sleeping recently?", options: [
    "Very poorly, constant interruptions or insomnia",
    "Poor, ofter waking tired or restless",
    "Fair, some good nights and some bad",
    "Good, generally well-rested",
    "Excellent, consistently refreshing sleep"
  ]},
  { key: "stress", label: "How do you typically handle stress and difficult emotions?", options: [
    "I feel completely overwhelmed and can't cope",
    "I struggle significantly and need support",
    "I manage but it takes considerable effort",
    "I cope well with occasional challenges",
    "I'm very resilient and adapt easily"
  ]},

  { key: "trauma", label: "Have you experienced any significant life changes or trauma recently?", options: [
    "Severe trauma that affects daily functioning",
    "Significant trauma that I'm working through",
    "Some major life changes but manageable",
    "Minor changes, generally stable",
    "No significant changes or trauma"
  ]},
  { key: "goal", label: "How would you prefer to work on your mental health?", options: [
    "Structured, goal-oriented approach with clear steps",
    "Exploratory, understanding deeper patterns and roots",
    "Procatical skills and coping stratergies",
    "Supportive relationship and emotional processing",
    "Combination of different approaches"
  ]},
  { key: "main", label: "What are your main areas of concern? (Please descride)", options: null},
];




export default function StepForm() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);


  const handleNext = (key, value) => {
    setAnswers({ ...answers, [key]: value });
    setStep(prev => prev + 1);
  };

  const handleSubmit = async () => {
    try {
        const res = await axios.post("http://localhost:8000/match-therapist", answers);
        setResult(res.data.result);  
    } catch (err) {
        console.error(err);
        alert("Something went wrong");
    }
    };

  const current = questions[step];

  return (
    <div>
      <div className="container">
        {step < questions.length ? (
          <QuestionCard
            question={current.label}
            options={current.options}
            placeholder={current.placeholder}
            onNext={(value) => handleNext(current.key, value)}
          />
        ) : result ? (
          <div className="textLeft spaceY4">
            <h2 className="resultTitle">Recommended Therapist(s)</h2>
            <div className="resultBox">{result}</div>
            <button
              onClick={() => {
                setStep(0);
                setAnswers({});
                setResult(null);
              }}
              className="buttonGreen"
            >
              Start Over
            </button>
          </div>
        ) : (
          <div className="textCenter">
            <h2 className="resultTitle">All done!</h2>
            <button onClick={handleSubmit} className="buttonBlue">
              Submit Assessment
            </button>
          </div>
        )}
      </div>

    </div>
  );


}
