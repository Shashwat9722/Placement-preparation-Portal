import React, { useState, useEffect } from 'react';

const interviewQuestions = [
  'Tell me about yourself.',
  'Why do you want to work at our company?',
  'What are your greatest strengths?',
  'What is your biggest weakness?',
  'Where do you see yourself in 5 years?',
  'Describe a challenging situation you faced and how you resolved it.',
  'Why should we hire you over other candidates?',
  'What are your salary expectations?',
  'Do you prefer working in a team or independently?',
  'Tell me about a time you demonstrated leadership.',
];

function MockInterview({ user }) {
  const [answers, setAnswers] = useState({});
  const [saved, setSaved]     = useState(false);

  const storageKey = `mockAnswers_${user.username}`;

  // Load saved answers on mount
  useEffect(() => {
    const stored = localStorage.getItem(storageKey);
    if (stored) setAnswers(JSON.parse(stored));
  }, [storageKey]);

  const handleChange = (index, value) => {
    setAnswers((prev) => ({ ...prev, [index]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(storageKey, JSON.stringify(answers));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const answeredCount = Object.values(answers).filter(
    (a) => a && a.trim().length > 0
  ).length;

  return (
    <div className="mock-section">
      <div className="page-header">
        <h2>🎯 Mock Interview</h2>
        <p>
          Practice your answers to common HR interview questions. Your responses
          are saved locally so you can continue later.
        </p>
      </div>

      {/* Stats bar */}
      <div className="mock-stats">
        Answered:{' '}
        <strong>
          {answeredCount} / {interviewQuestions.length}
        </strong>
        &nbsp;&nbsp;questions
      </div>

      {/* Questions */}
      <div className="questions-list">
        {interviewQuestions.map((question, index) => (
          <div key={index} className="mock-question-card">
            <div className="mock-question-header">
              <span className="question-num">Q{index + 1}</span>
              <p className="mock-question-text">{question}</p>
            </div>
            <textarea
              className="answer-textarea"
              rows={4}
              value={answers[index] || ''}
              onChange={(e) => handleChange(index, e.target.value)}
              placeholder="Type your answer here…"
            />
          </div>
        ))}
      </div>

      {/* Save button */}
      <div className="save-section">
        <button className="save-btn" onClick={handleSave}>
          💾 Save All Answers
        </button>
        {saved && (
          <span className="save-success">✅ Answers saved successfully!</span>
        )}
      </div>
    </div>
  );
}

export default MockInterview;
