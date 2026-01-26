import React, { useState } from 'react';

export default function AIAnalysisPanel({ verse }) {
  const [selectedTab, setSelectedTab] = useState('analysis');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [error, setError] = useState(null);
  const [question, setQuestion] = useState('');
  const [questionAnswer, setQuestionAnswer] = useState(null);

  const handleAnalyzeVerse = async () => {
    if (!verse) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:5000/api/analyze-verse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: verse.reference,
          text: verse.text,
          originalLanguage: verse.originalLanguage?.language
        })
      });

      if (!response.ok) throw new Error('Failed to analyze verse');
      
      const data = await response.json();
      setAnalysisResult(data.analysis);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAskQuestion = async (e) => {
    e.preventDefault();
    if (!verse || !question.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:5000/api/ask-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: verse.reference,
          text: verse.text,
          question: question.trim()
        })
      });

      if (!response.ok) throw new Error('Failed to answer question');
      
      const data = await response.json();
      setQuestionAnswer(data.answer);
      setQuestion('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!verse) {
    return (
      <div className="ai-analysis-panel">
        <p className="placeholder">Search for a verse first to use AI analysis features.</p>
      </div>
    );
  }

  return (
    <div className="ai-analysis-panel">
      <div className="ai-tabs">
        <button 
          className={`ai-tab ${selectedTab === 'analysis' ? 'active' : ''}`}
          onClick={() => setSelectedTab('analysis')}
        >
          🤖 Analysis
        </button>
        <button 
          className={`ai-tab ${selectedTab === 'questions' ? 'active' : ''}`}
          onClick={() => setSelectedTab('questions')}
        >
          ❓ Ask Questions
        </button>
      </div>

      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}

      {selectedTab === 'analysis' && (
        <div className="ai-analysis-content">
          <h3>AI-Powered Verse Analysis</h3>
          <p className="ai-description">
            Get AI-powered insights about this verse including meaning, etymology, and spiritual significance.
          </p>
          
          <button 
            onClick={handleAnalyzeVerse}
            disabled={loading}
            className="ai-button"
          >
            {loading ? 'Analyzing...' : 'Analyze This Verse'}
          </button>

          {analysisResult && (
            <div className="ai-result">
              <div className="ai-content">
                {analysisResult.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {selectedTab === 'questions' && (
        <div className="ai-questions-content">
          <h3>Ask Questions About This Verse</h3>
          <p className="ai-description">
            Ask any question about this verse's meaning, languages, historical context, or spiritual application.
          </p>

          <form onSubmit={handleAskQuestion} className="question-form">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask a question about this verse (e.g., 'What does this verse mean in the original Greek?' or 'How does this apply to my life today?')"
              disabled={loading}
              rows={4}
              className="question-input"
            />
            <button 
              type="submit"
              disabled={loading || !question.trim()}
              className="ai-button"
            >
              {loading ? 'Thinking...' : 'Get Answer'}
            </button>
          </form>

          {questionAnswer && (
            <div className="ai-result">
              <div className="question-display">
                <h4>Your Question:</h4>
                <p className="user-question">{question}</p>
              </div>
              <div className="ai-content">
                <h4>Answer:</h4>
                {questionAnswer.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
