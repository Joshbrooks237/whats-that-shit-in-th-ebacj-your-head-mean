import React from 'react';
import TranslationCompare from './TranslationCompare';

export default function VerseDisplay({ verse }) {
  if (!verse) return null;

  return (
    <div className="verse-display">
      <div className="verse-header">
        <h2>{verse.reference}</h2>
        <span className="translation-badge">{verse.translation.split(' ')[0]}</span>
      </div>

      <div className="verse-text">
        <p className="verse-content">{verse.text}</p>
      </div>

      {verse.originalLanguage && (
        <div className="original-language-preview">
          <h3>Original Language</h3>
          <div className="language-info">
            <p><strong>Language:</strong> {verse.originalLanguage.language}</p>
            {verse.originalLanguage.transliteration && (
              <p><strong>Transliteration:</strong> <em>{verse.originalLanguage.transliteration}</em></p>
            )}
          </div>
          <p className="hint">View full etymology in the Etymology tab for detailed word-by-word analysis.</p>
        </div>
      )}

      {verse.availableTranslations && verse.availableTranslations.length > 1 && (
        <TranslationCompare verse={verse} />
      )}

      <div className="verse-metadata">
        <small>
          {verse.metadata?.source && <span>Source: {verse.metadata.source} • </span>}
          Fetched: {new Date(verse.metadata?.fetchedAt).toLocaleString()}
        </small>
      </div>
    </div>
  );
}
