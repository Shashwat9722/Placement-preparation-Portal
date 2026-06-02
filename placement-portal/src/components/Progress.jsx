import React from 'react';

const getGrade = (pct) => {
  if (pct >= 80) return { grade: 'A', color: '#27ae60' };
  if (pct >= 60) return { grade: 'B', color: '#f39c12' };
  if (pct >= 40) return { grade: 'C', color: '#e67e22' };
  return               { grade: 'D', color: '#e74c3c' };
};

function Progress({ user }) {
  const scores     = JSON.parse(localStorage.getItem(`scores_${user.username}`) || '[]');
  const totalTests = scores.length;
  const avgScore   =
    totalTests > 0
      ? Math.round(scores.reduce((s, r) => s + r.percentage, 0) / totalTests)
      : null;
  const bestScore  =
    totalTests > 0 ? Math.max(...scores.map((r) => r.percentage)) : null;

  return (
    <div className="progress-section">
      <div className="page-header">
        <h2>📊 My Progress</h2>
        <p>Track your aptitude test performance and improvement over time.</p>
      </div>

      {/* Summary stats */}
      <div className="progress-stats-grid">
        <div className="progress-stat-card">
          <div className="pstat-icon">📝</div>
          <h3>{totalTests}</h3>
          <p>Tests Taken</p>
        </div>
        <div className="progress-stat-card">
          <div className="pstat-icon">📈</div>
          <h3>{avgScore !== null ? `${avgScore}%` : '—'}</h3>
          <p>Average Score</p>
        </div>
        <div className="progress-stat-card">
          <div className="pstat-icon">🏆</div>
          <h3>{bestScore !== null ? `${bestScore}%` : '—'}</h3>
          <p>Best Score</p>
        </div>
      </div>

      {/* History table or empty state */}
      {totalTests === 0 ? (
        <div className="no-data-card">
          <div className="no-data-icon">📭</div>
          <h3>No Tests Taken Yet</h3>
          <p>Complete an Aptitude Test to see your results here.</p>
        </div>
      ) : (
        <div className="table-container">
          <h3 className="table-title">Test History</h3>
          <table className="progress-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((record, i) => {
                const { grade, color } = getGrade(record.percentage);
                const barWidth = Math.max(record.percentage, 4); // min 4px visual
                return (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{record.date}</td>
                    <td>
                      {record.score} / {record.total}
                    </td>
                    <td>
                      <div className="table-progress-bar">
                        <div
                          className="table-progress-fill"
                          style={{
                            width: `${barWidth}%`,
                            backgroundColor: color,
                            maxWidth: '120px',
                          }}
                        />
                        <span>{record.percentage}%</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className="grade-badge"
                        style={{ backgroundColor: color }}
                      >
                        {grade}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Progress;
