import React, { useState } from 'react';

export default function TranslationCompare({ verse }) {
  const [showComparison, setShowComparison] = useState(false);

  if (!verse || !verse.otherTranslations) {
    return null;
  }

  const translations = [
    { code: 'KJV', name: 'King James Version', text: verse.translation === 'KJV (Public Domain)' ? verse.text : verse.otherTranslations?.KJV?.text },
    { code: 'BSB', name: 'Berean Study Bible', text: verse.otherTranslations?.BSB?.text },
    { code: 'MNTB', name: 'Majority Text Bible', text: verse.otherTranslations?.MNTB?.text }
  ];

  return (
    <div className="translation-compare">
      <button 
        onClick={() => setShowComparison(!showComparison)}
        className="compare-toggle"
      >
        {showComparison ? '✓ Hide Comparison' : '+ Compare Translations'}
      </button>

      {showComparison && (
        <div className="comparison-panel">
          <h4>Compare Translations</h4>
          <div className="translations-grid">
            {translations.map((trans) => (
              trans.text && (
                <div key={trans.code} className="translation-box">
                  <div className="translation-header">
                    <h5>{trans.code}</h5>
                    <span className="translation-name">{trans.name}</span>
                  </div>
                  <div className="translation-text">
                    <p>{trans.text}</p>
                  </div>
                </div>
              )
            ))}
          </div>
          
          <div className="translation-notes">
            <h5>Translation Notes:</h5>
            <ul>
              <li><strong>KJV</strong> - Traditional, word-for-word from 1611. Beautiful language, uses "thou/thee."</li>
              <li><strong>BSB</strong> - Modern, excellent for study. Based on critical Greek texts. Includes cross-references.</li>
              <li><strong>MNTB</strong> - Based on Byzantine Majority Text. Alternative textual tradition, modern language.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
