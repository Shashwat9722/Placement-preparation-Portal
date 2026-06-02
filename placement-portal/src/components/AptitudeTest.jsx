import React, { useState } from 'react';
import questionsData from '../data/questions';
import QuestionCard from './QuestionCard';

const TOTAL = questionsData.length;

function AptitudeTest({ user }) {
  const [phase, setPhase]           = useState('intro'); // 'intro' | 'quiz' | 'result'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers]       = useState({});   // { questionId: optionIndex }
  const [score, setScore]           = useState(0);

  // ── start / reset ───────────────────────────────────────────
  const startTest = () => {
    setCurrentIdx(0);
    setAnswers({});
    setScore(0);
    setPhase('quiz');
  };

  // ── answer selection ────────────────────────────────────────
  const handleSelect = (questionId, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  // ── navigation ──────────────────────────────────────────────
  const goNext = () => setCurrentIdx((i) => i + 1);
  const goPrev = () => setCurrentIdx((i) => i - 1);

  // ── submit ──────────────────────────────────────────────────
  const handleSubmit = () => {
    let correct = 0;
    questionsData.forEach((q) => {
      if (answers[q.id] === q.answer) correct++;
    });
    const percentage = Math.round((correct / TOTAL) * 100);
    setScore(correct);
    setPhase('result');

    // Persist score
    const key = `scores_${user.username}`;
    const history = JSON.parse(localStorage.getItem(key) || '[]');
    history.push({
      date: new Date().toLocaleDateString(),
      score: correct,
      total: TOTAL,
      percentage,
    });
    localStorage.setItem(key, JSON.stringify(history));
  };

  // ── helpers ─────────────────────────────────────────────────
  const answeredCount = Object.keys(answers).length;

  const getResult = () => {
    const pct = Math.round((score / TOTAL) * 100);
    if (pct >= 80) return { msg: 'Excellent! 🎉', color: '#27ae60' };
    if (pct >= 60) return { msg: 'Good Job! 👍',  color: '#f39c12' };
    return           { msg: 'Keep Practicing! 💪', color: '#e74c3c' };
  };

  // ── render: intro ───────────────────────────────────────────
  if (phase === 'intro') {
    return (
      <div className="aptitude-section">
        <div className="page-header">
          <h2>📝 Aptitude Test</h2>
          <p>Test your aptitude skills with MCQ-based questions.</p>
        </div>

        <div className="test-intro-card">
          <div className="test-info-grid">
            <div className="test-info-item">
              <span className="info-icon">❓</span>
              <span>{TOTAL} Questions</span>
            </div>
            <div className="test-info-item">
              <span className="info-icon">⏱️</span>
              <span>No Time Limit</span>
            </div>
            <div className="test-info-item">
              <span className="info-icon">🔄</span>
              <span>Unlimited Attempts</span>
            </div>
          </div>

          <ul className="test-instructions">
            <li>Read each question carefully before answering.</li>
            <li>Select the best option from the four choices given.</li>
            <li>Use the Previous / Next buttons to navigate freely.</li>
            <li>Answer all {TOTAL} questions before clicking Submit.</li>
            <li>Your score is saved automatically after submission.</li>
          </ul>

          <button className="start-btn" onClick={startTest}>
            Start Test
          </button>
        </div>
      </div>
    );
  }

  // ── render: result ──────────────────────────────────────────
  if (phase === 'result') {
    const { msg, color } = getResult();
    const pct = Math.round((score / TOTAL) * 100);

    return (
      <div className="aptitude-section">
        <div className="page-header">
          <h2>📝 Aptitude Test</h2>
        </div>

        <div className="result-card">
          <div className="result-icon">🏆</div>
          <h2 style={{ color }}>{msg}</h2>

          <div className="result-score">
            <span className="score-big">{score}</span>
            <span className="score-total"> / {TOTAL}</span>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{ width: `${pct}%`, backgroundColor: color }}
            />
          </div>
          <p className="score-percentage">{pct}% Correct</p>

          <div className="result-details">
            <span className="correct">✅ Correct: {score}</span>
            <span className="incorrect">❌ Wrong: {TOTAL - score}</span>
          </div>

          <div className="result-actions">
            <button className="retry-btn" onClick={startTest}>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── render: quiz ─────────────────────────────────────────────
  const question    = questionsData[currentIdx];
  const isLastQ     = currentIdx === TOTAL - 1;
  const allAnswered = answeredCount === TOTAL;

  return (
    <div className="aptitude-section">
      <div className="page-header">
        <h2>📝 Aptitude Test</h2>
      </div>

      {/* Progress bar */}
      <div className="test-progress-bar">
        <div className="test-meta">
          <span>Question {currentIdx + 1} of {TOTAL}</span>
          <span>Answered: {answeredCount} / {TOTAL}</span>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${((currentIdx + 1) / TOTAL) * 100}%` }}
          />
        </div>
      </div>

      {/* Current question */}
      <QuestionCard
        question={question}
        questionNumber={currentIdx + 1}
        selectedAnswer={answers[question.id]}
        onAnswerSelect={handleSelect}
      />

      {/* Navigation */}
      <div className="test-navigation">
        <button
          className="nav-prev-btn"
          onClick={goPrev}
          disabled={currentIdx === 0}
        >
          ← Previous
        </button>

        {isLastQ ? (
          <button
            className="submit-test-btn"
            onClick={handleSubmit}
            disabled={!allAnswered}
          >
            Submit Test
          </button>
        ) : (
          <button className="nav-next-btn" onClick={goNext}>
            Next →
          </button>
        )}
      </div>

      {/* Warning if not all answered on last question */}
      {isLastQ && !allAnswered && (
        <p className="warning-msg">
          ⚠️ Please answer all {TOTAL} questions before submitting.
          ({TOTAL - answeredCount} remaining)
        </p>
      )}
    </div>
  );
}

export default AptitudeTest;
