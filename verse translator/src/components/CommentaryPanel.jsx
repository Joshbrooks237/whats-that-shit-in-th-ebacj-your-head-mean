import React from 'react';

export default function CommentaryPanel({ verse }) {
  if (!verse || !verse.commentary) {
    return (
      <div className="commentary-panel">
        <p className="placeholder">Commentary data will appear here once loaded from the API.</p>
      </div>
    );
  }

  return (
    <div className="commentary-panel">
      <div className="commentary-intro">
        <h3>Biblical Commentary</h3>
        <p>Theological insights and contextual understanding from biblical scholars.</p>
      </div>

      {verse.commentary.historicalContext && (
        <div className="commentary-section">
          <h4>Historical Context</h4>
          <p>{verse.commentary.historicalContext}</p>
        </div>
      )}

      {verse.commentary.mainTheme && (
        <div className="commentary-section">
          <h4>Main Theme</h4>
          <p>{verse.commentary.mainTheme}</p>
        </div>
      )}

      {verse.commentary.spiritualApplication && (
        <div className="commentary-section">
          <h4>Spiritual Application</h4>
          <p>{verse.commentary.spiritualApplication}</p>
        </div>
      )}

      {verse.commentary.sources && (
        <div className="commentary-sources">
          <h4>Sources</h4>
          <ul>
            {verse.commentary.sources.map((source, idx) => (
              <li key={idx}>{source}</li>
            ))}
          </ul>
        </div>
      )}

      {!verse.commentary.historicalContext && !verse.commentary.mainTheme && (
        <div className="empty-state">
          <p>Commentary sources are being integrated. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
