import React, { useState, useEffect } from 'react';
import VerseSearch from './components/VerseSearch';
import VerseDisplay from './components/VerseDisplay';
import EtymologyPanel from './components/EtymologyPanel';
import CommentaryPanel from './components/CommentaryPanel';
import AIAnalysisPanel from './components/AIAnalysisPanel';
import './App.css';

export default function App() {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('verse');
  const [options, setOptions] = useState({
    includeEtymology: true,
    includeCommentary: true,
    translation: 'NIV'
  });

  const fetchVerse = async (reference) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        includeEtymology: options.includeEtymology,
        includeCommentary: options.includeCommentary
      });
      
      const response = await fetch(
        `http://localhost:5000/api/verse/${encodeURIComponent(reference)}?${params}`
      );
      
      if (!response.ok) throw new Error('Verse not found');
      
      const data = await response.json();
      setVerse(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>✨ Verse Roots</h1>
          <p>Deep Bible Study • Spiritual Etymology • Original Language Insights</p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {/* Search Section */}
          <VerseSearch 
            onSearch={fetchVerse} 
            loading={loading}
            options={options}
            setOptions={setOptions}
          />

          {/* Error Display */}
          {error && (
            <div className="error-message">
              <p>⚠️ {error}</p>
            </div>
          )}

          {/* Results Section */}
          {verse && !loading && (
            <div className="results-section">
              <div className="tabs">
                <button 
                  className={`tab ${activeTab === 'verse' ? 'active' : ''}`}
                  onClick={() => setActiveTab('verse')}
                >
                  Verse
                </button>
                {options.includeEtymology && (
                  <button 
                    className={`tab ${activeTab === 'etymology' ? 'active' : ''}`}
                    onClick={() => setActiveTab('etymology')}
                  >
                    Etymology
                  </button>
                )}
                {options.includeCommentary && (
                  <button 
                    className={`tab ${activeTab === 'commentary' ? 'active' : ''}`}
                    onClick={() => setActiveTab('commentary')}
                  >
                    Commentary
                  </button>
                )}
                <button 
                  className={`tab ${activeTab === 'ai' ? 'active' : ''}`}
                  onClick={() => setActiveTab('ai')}
                >
                  🤖 AI Analysis
                </button>
              </div>

              <div className="tab-content">
                {activeTab === 'verse' && <VerseDisplay verse={verse} />}
                {activeTab === 'etymology' && <EtymologyPanel verse={verse} />}
                {activeTab === 'commentary' && <CommentaryPanel verse={verse} />}
                {activeTab === 'ai' && <AIAnalysisPanel verse={verse} />}
              </div>
            </div>
          )}

          {/* Welcome State */}
          {!verse && !loading && (
            <div className="welcome-message">
              <div className="welcome-card">
                <h2>Welcome to Verse Roots</h2>
                <p>
                  Discover the depths of Scripture through spiritual etymology, 
                  original language insights, and theological commentary.
                </p>
                <div className="welcome-features">
                  <div className="feature">
                    <span className="icon">📖</span>
                    <h3>Deep Study</h3>
                    <p>Access multiple Bible translations and commentaries</p>
                  </div>
                  <div className="feature">
                    <span className="icon">🔤</span>
                    <h3>Etymology</h3>
                    <p>Explore Hebrew, Greek, and Aramaic roots</p>
                  </div>
                  <div className="feature">
                    <span className="icon">💡</span>
                    <h3>Insights</h3>
                    <p>Understand spiritual meaning and application</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
