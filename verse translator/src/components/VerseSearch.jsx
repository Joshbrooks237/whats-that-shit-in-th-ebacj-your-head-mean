import React, { useState } from 'react';

export default function VerseSearch({ onSearch, loading, options, setOptions }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input);
    }
  };

  return (
    <div className="search-section">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter verse reference (e.g., John 3:16, Romans 6:23)"
            disabled={loading}
            className="search-input"
          />
          <button type="submit" disabled={loading} className="search-button">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      <div className="search-options">
        <label className="option-checkbox">
          <input
            type="checkbox"
            checked={options.includeEtymology}
            onChange={(e) => setOptions({
              ...options,
              includeEtymology: e.target.checked
            })}
          />
          <span>Include Etymology</span>
        </label>
        <label className="option-checkbox">
          <input
            type="checkbox"
            checked={options.includeCommentary}
            onChange={(e) => setOptions({
              ...options,
              includeCommentary: e.target.checked
            })}
          />
          <span>Include Commentary</span>
        </label>
        
        <select 
          value={options.translation}
          onChange={(e) => setOptions({
            ...options,
            translation: e.target.value
          })}
          className="translation-select"
          title="Select Bible translation"
        >
          <optgroup label="Bible Translations">
            <option value="KJV">KJV - King James Version (1611)</option>
            <option value="BSB">BSB - Berean Study Bible (Modern)</option>
            <option value="MNTB">MNTB - Majority Text Bible (Byzantine)</option>
          </optgroup>
        </select>
      </div>

      <div className="translation-info">
        <small>
          <strong>Current:</strong> {options.translation === 'KJV' && 'King James Version - Traditional, word-for-word'} 
          {options.translation === 'BSB' && 'Berean Study Bible - Modern, detailed study'} 
          {options.translation === 'MNTB' && 'Majority Text Bible - Byzantine text tradition'}
        </small>
      </div>
    </div>
  );
}
