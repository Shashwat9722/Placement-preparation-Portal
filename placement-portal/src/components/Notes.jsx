import React, { useState } from 'react';
import notesData from '../data/notes';

const categories = [
  { id: 'aptitude',  label: '🔢 Aptitude',     color: '#3498db' },
  { id: 'technical', label: '💻 Technical',     color: '#e74c3c' },
  { id: 'hr',        label: '🤝 HR Interview',  color: '#27ae60' },
];

function Notes() {
  const [activeCategory, setActiveCategory] = useState('aptitude');
  const [expandedNote, setExpandedNote]     = useState(null);

  const handleCategoryChange = (id) => {
    setActiveCategory(id);
    setExpandedNote(null);
  };

  const toggleNote = (index) => {
    setExpandedNote((prev) => (prev === index ? null : index));
  };

  const currentNotes = notesData[activeCategory] || [];
  const activeColor  = categories.find((c) => c.id === activeCategory)?.color;

  return (
    <div className="notes-section">
      <div className="page-header">
        <h2>📚 Study Notes</h2>
        <p>Tap a topic to expand and read the notes. Switch categories using the tabs below.</p>
      </div>

      {/* Category tabs */}
      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
            style={
              activeCategory === cat.id
                ? { backgroundColor: cat.color, color: '#fff', borderColor: cat.color }
                : {}
            }
            onClick={() => handleCategoryChange(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Notes list */}
      <div className="notes-list">
        {currentNotes.map((note, index) => (
          <div key={index} className="note-card">
            <div
              className="note-header"
              onClick={() => toggleNote(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && toggleNote(index)}
            >
              <h3>{note.title}</h3>
              <span
                className="note-toggle"
                style={{ color: activeColor }}
              >
                {expandedNote === index ? '▲' : '▼'}
              </span>
            </div>

            {expandedNote === index && (
              <div className="note-content">
                <p>{note.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;
