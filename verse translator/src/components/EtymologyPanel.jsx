import React from 'react';

export default function EtymologyPanel({ verse }) {
  if (!verse || !verse.etymology || verse.etymology.length === 0) {
    return (
      <div className="etymology-panel">
        <p className="placeholder">Etymology data will appear here once loaded from the API.</p>
      </div>
    );
  }

  return (
    <div className="etymology-panel">
      <div className="etymology-intro">
        <h3>Word-by-Word Etymology</h3>
        <p>Exploring the Hebrew, Greek, and Aramaic roots of key words in this verse.</p>
      </div>

      <div className="etymology-list">
        {verse.etymology.map((word, idx) => (
          <div key={idx} className="etymology-word">
            <div className="word-header">
              <h4>{word.englishWord}</h4>
              <span className="strongs-ref">{word.strongsNumber}</span>
            </div>

            <div className="word-details">
              <div className="detail-row">
                <label>Original Term:</label>
                <span className="original-text">{word.originalTerm}</span>
              </div>
              <div className="detail-row">
                <label>Transliteration:</label>
                <span className="transliteration">{word.transliteration}</span>
              </div>
              <div className="detail-row">
                <label>Literal Meaning:</label>
                <span>{word.literalMeaning}</span>
              </div>
              <div className="detail-row">
                <label>Nuance:</label>
                <span>{word.nuance}</span>
              </div>
            </div>

            {word.usageExamples && (
              <div className="usage-examples">
                <h5>Usage in Scripture:</h5>
                <ul>
                  {word.usageExamples.map((usage, i) => (
                    <li key={i}>{usage}</li>
                  ))}
                </ul>
              </div>
            )}

            {word.spiritualSignificance && (
              <div className="spiritual-significance">
                <h5>Spiritual Significance</h5>
                <p>{word.spiritualSignificance}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
