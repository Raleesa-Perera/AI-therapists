import React, { useState, useEffect } from 'react';
import './QuestionCard.css';

export default function QuestionCard({ question, options, onNext }) {
  const [input, setInput] = useState("");

  //Reset input when question or options change
  useEffect(() => {
    setInput("");
  }, [question, options]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) onNext(input);
  };

  const isTextarea = options === null;

  return (
    <form onSubmit={handleSubmit}>
      <h2>{question}</h2>

      {isTextarea ? (
        <textarea
          placeholder="Describe any specific challenges, triggers or areas where you'd like to support..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      ) : (
        options.map((opt, idx) => (
          <label key={idx}>
            <input
              type="radio"
              value={opt}
              checked={input === opt}
              onChange={(e) => setInput(e.target.value)}
              required
            />
            {opt}
          </label>
        ))
      )}

      <button type="submit">Next</button>
    </form>
  );
}
