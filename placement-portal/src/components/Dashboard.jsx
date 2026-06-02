import React from 'react';

const features = [
  {
    id: 'notes',
    title: 'Study Notes',
    description: 'Access curated notes on Aptitude, Technical, and HR topics.',
    icon: '📚',
    color: '#3498db',
  },
  {
    id: 'aptitude',
    title: 'Aptitude Test',
    description: 'Practice MCQ-based aptitude tests to sharpen your speed and accuracy.',
    icon: '📝',
    color: '#e74c3c',
  },
  {
    id: 'mock',
    title: 'Mock Interview',
    description: 'Answer common HR interview questions and save your responses.',
    icon: '🎯',
    color: '#27ae60',
  },
  {
    id: 'progress',
    title: 'My Progress',
    description: 'View your test history, scores, and grades in one place.',
    icon: '📊',
    color: '#9b59b6',
  },
];

function Dashboard({ user, setActivePage }) {
  const scores = JSON.parse(
    localStorage.getItem(`scores_${user.username}`) || '[]'
  );
  const totalTests = scores.length;
  const lastScore  = totalTests > 0 ? scores[scores.length - 1] : null;
  const avgScore   =
    totalTests > 0
      ? Math.round(
          scores.reduce((sum, s) => sum + s.percentage, 0) / totalTests
        )
      : null;

  return (
    <div className="dashboard">
      {/* Welcome banner */}
      <div className="welcome-banner">
        <h1>
          Welcome back, <span>{user.username}</span>! 👋
        </h1>
        <p>Continue your placement preparation journey.</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-info">
            <h3>{totalTests}</h3>
            <p>Tests Taken</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🏆</div>
          <div className="stat-info">
            <h3>{lastScore ? `${lastScore.score}/${lastScore.total}` : '—'}</h3>
            <p>Last Score</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div className="stat-info">
            <h3>{avgScore !== null ? `${avgScore}%` : '—'}</h3>
            <p>Average Score</p>
          </div>
        </div>
      </div>

      {/* Feature cards */}
      <h2 className="section-title">Quick Access</h2>
      <div className="features-grid">
        {features.map((f) => (
          <div
            key={f.id}
            className="feature-card"
            style={{ borderTop: `4px solid ${f.color}` }}
            onClick={() => setActivePage(f.id)}
          >
            <div className="feature-icon" style={{ color: f.color }}>
              {f.icon}
            </div>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
            <button
              className="feature-btn"
              style={{ backgroundColor: f.color }}
            >
              Go to {f.title} →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
