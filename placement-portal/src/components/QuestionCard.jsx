import React from 'react';

function QuestionCard({ question, questionNumber, selectedAnswer, onAnswerSelect }) {
  return (
    <div className="question-card">
      <div className="question-number">Question {questionNumber}</div>
      <p className="question-text">{question.question}</p>

      <div className="options-list">
        {question.options.map((option, index) => (
          <div
            key={index}
            className={`option ${selectedAnswer === index ? 'selected' : ''}`}
            onClick={() => onAnswerSelect(question.id, index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onAnswerSelect(question.id, index)}
          >
            <span className="option-label">
              {String.fromCharCode(65 + index)}.
            </span>
            <span className="option-text">{option}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;
