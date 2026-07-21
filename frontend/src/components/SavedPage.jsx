import React, { useState } from 'react';
import './SavedPage.css';

const GRADE_COLORS = {
  ceremonial: '#3a6b4a',
  culinary: '#8b6f47',
  house_blend: '#5a8a6a',
  unknown: '#aaa'
};

export default function SavedPage({ savedCafes, sessionId, onGoToMap, onUnsave, onRefreshSaved }) {
  const [editingId, setEditingId] = useState(null);
  const [noteText, setNoteText] = useState('');

  const startEditing = (cafe) => {
    setEditingId(cafe.id);
    setNoteText(cafe.user_notes || '');
  };

  const saveNote = async (cafeId) => {
    await fetch(`http://localhost:3001/api/cafes/${cafeId}/notes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId, notes: noteText })
    });
    setEditingId(null);
    onRefreshSaved();
  };

  return (
    <div className="saved-page">
      <div className="saved-hero">
        <p className="saved-eyebrow">your collection ✦</p>
        <h2 className="saved-title">saved cafés</h2>
        {savedCafes.length === 0 && (
          <p className="saved-empty">
            no saved cafés yet — <button className="link-btn" onClick={onGoToMap}>explore the map</button> to find some 🍵
          </p>
        )}
      </div>

      <div className="saved-grid">
        {savedCafes.map(cafe => (
          <div key={cafe.id} className="saved-card">
            <div className="saved-card-top">
              <span
                className="card-grade"
                style={{ backgroundColor: GRADE_COLORS[cafe.matcha_grade] || '#aaa' }}
              >
                {cafe.matcha_grade?.replace('_', ' ')}
              </span>
              <button
                className="unsave-btn"
                onClick={() => onUnsave(cafe.id)}
                title="Remove from saved"
              >
                ✕
              </button>
            </div>

            <h3 className="saved-card-name">{cafe.name}</h3>
            <p className="saved-card-location">{cafe.city}</p>

            <div className="saved-tags">
              {cafe.oat_milk ? <span className="tag tag--yes">🥛 oat milk</span> : null}
              {cafe.wifi ? <span className="tag tag--yes">📶 wifi</span> : null}
              {cafe.seating ? <span className="tag tag--yes">🪑 seating</span> : null}
            </div>

            <div className="notes-section">
              {editingId === cafe.id ? (
                <>
                  <textarea
                    className="notes-input"
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    placeholder="write your thoughts..."
                    rows={3}
                    autoFocus
                  />
                  <div className="notes-actions">
                    <button className="notes-save-btn" onClick={() => saveNote(cafe.id)}>save note</button>
                    <button className="notes-cancel-btn" onClick={() => setEditingId(null)}>cancel</button>
                  </div>
                </>
              ) : (
                <div className="notes-display" onClick={() => startEditing(cafe)}>
                  {cafe.user_notes
                    ? <p className="notes-text">"{cafe.user_notes}"</p>
                    : <p className="notes-placeholder">+ add a note</p>
                  }
                </div>
              )}
            </div>

            <button className="card-map-btn" onClick={onGoToMap}>
              view on map →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}