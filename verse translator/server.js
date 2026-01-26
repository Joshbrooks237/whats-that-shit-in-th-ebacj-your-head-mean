import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import axios from 'axios';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// OpenAI API Configuration
const openaiClient = axios.create({
  baseURL: 'https://api.openai.com/v1',
  headers: {
    'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
    'Content-Type': 'application/json'
  }
});

// ==========================================
// API INTEGRATION LAYER
// ==========================================

/**
 * Scripture API Services - Ready for integration
 * Each service will connect to a different Bible data source
 */

// Bible API Service - Multiple Translations
const bibleApiService = {
  baseURL: 'https://bible-api.com',
  
  getVerse: async (reference, translation = 'KJV') => {
    try {
      console.log(`[Bible API] Fetching ${reference} (${translation})`);
      
      // Try public domain Bible API first
      const formattedRef = reference.replace(/ /g, '+').replace(/:/g, ':');
      const response = await axios.get(`${bibleApiService.baseURL}/${formattedRef}`);
      
      return {
        reference: response.data.reference,
        text: response.data.text,
        translation: translation || 'KJV',
        verses: response.data.verses || []
      };
    } catch (error) {
      console.error('Bible API Error:', error.message);
      // Fallback to local Bible data with translation variants
      return bibleApiService.getLocalVerse(reference, translation);
    }
  },
  
  searchVerses: async (query) => {
    try {
      console.log(`[Bible API] Searching for "${query}"`);
      const response = await axios.get(`${bibleApiService.baseURL}/search?query=${encodeURIComponent(query)}`);
      return response.data || [];
    } catch (error) {
      console.error('Bible Search Error:', error.message);
      return [];
    }
  },
  
  // Fallback: Local Bible verses with multiple translations
  getLocalVerse: (reference, translation = 'KJV') => {
    const localBibles = {
      'John 3:16': {
        'KJV': {
          reference: 'John 3:16',
          text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
          translation: 'KJV (Public Domain)',
          verses: [{
            book_id: 'John',
            book_name: 'John',
            chapter: 3,
            verse: 16,
            text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.'
          }]
        },
        'BSB': {
          reference: 'John 3:16',
          text: 'For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish, but have eternal life.',
          translation: 'BSB (Berean Study Bible)',
          verses: [{
            book_id: 'John',
            book_name: 'John',
            chapter: 3,
            verse: 16,
            text: 'For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish, but have eternal life.'
          }]
        },
        'MNTB': {
          reference: 'John 3:16',
          text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth on him should not perish, but have eternal life.',
          translation: 'MNTB (Majority Text Bible)',
          verses: [{
            book_id: 'John',
            book_name: 'John',
            chapter: 3,
            verse: 16,
            text: 'For God so loved the world, that he gave his only begotten Son, that whosoever believeth on him should not perish, but have eternal life.'
          }]
        }
      },
      'Romans 6:23': {
        'KJV': {
          reference: 'Romans 6:23',
          text: 'For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.',
          translation: 'KJV (Public Domain)',
          verses: [{
            book_id: 'Romans',
            book_name: 'Romans',
            chapter: 6,
            verse: 23,
            text: 'For the wages of sin is death; but the gift of God is eternal life through Jesus Christ our Lord.'
          }]
        },
        'BSB': {
          reference: 'Romans 6:23',
          text: 'For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.',
          translation: 'BSB (Berean Study Bible)',
          verses: [{
            book_id: 'Romans',
            book_name: 'Romans',
            chapter: 6,
            verse: 23,
            text: 'For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.'
          }]
        },
        'MNTB': {
          reference: 'Romans 6:23',
          text: 'For the wages of sin is death; but the gracious gift of God is eternal life in Christ Jesus our Lord.',
          translation: 'MNTB (Majority Text Bible)',
          verses: [{
            book_id: 'Romans',
            book_name: 'Romans',
            chapter: 6,
            verse: 23,
            text: 'For the wages of sin is death; but the gracious gift of God is eternal life in Christ Jesus our Lord.'
          }]
        }
      },
      'Psalm 23:1': {
        'KJV': {
          reference: 'Psalm 23:1',
          text: 'The LORD is my shepherd; I shall not want.',
          translation: 'KJV (Public Domain)',
          verses: [{
            book_id: 'Psalm',
            book_name: 'Psalm',
            chapter: 23,
            verse: 1,
            text: 'The LORD is my shepherd; I shall not want.'
          }]
        },
        'BSB': {
          reference: 'Psalm 23:1',
          text: 'The LORD is my shepherd; I shall not be in want.',
          translation: 'BSB (Berean Study Bible)',
          verses: [{
            book_id: 'Psalm',
            book_name: 'Psalm',
            chapter: 23,
            verse: 1,
            text: 'The LORD is my shepherd; I shall not be in want.'
          }]
        },
        'MNTB': {
          reference: 'Psalm 23:1',
          text: 'The LORD is my shepherd; I shall not want.',
          translation: 'MNTB (Majority Text Bible)',
          verses: [{
            book_id: 'Psalm',
            book_name: 'Psalm',
            chapter: 23,
            verse: 1,
            text: 'The LORD is my shepherd; I shall not want.'
          }]
        }
      },
      '1 John 4:8': {
        'KJV': {
          reference: '1 John 4:8',
          text: 'He that loveth not knoweth not God; for God is love.',
          translation: 'KJV (Public Domain)',
          verses: [{
            book_id: '1 John',
            book_name: '1 John',
            chapter: 4,
            verse: 8,
            text: 'He that loveth not knoweth not God; for God is love.'
          }]
        },
        'BSB': {
          reference: '1 John 4:8',
          text: 'Whoever does not love does not know God, because God is love.',
          translation: 'BSB (Berean Study Bible)',
          verses: [{
            book_id: '1 John',
            book_name: '1 John',
            chapter: 4,
            verse: 8,
            text: 'Whoever does not love does not know God, because God is love.'
          }]
        },
        'MNTB': {
          reference: '1 John 4:8',
          text: 'He who does not love does not know God, for God is love.',
          translation: 'MNTB (Majority Text Bible)',
          verses: [{
            book_id: '1 John',
            book_name: '1 John',
            chapter: 4,
            verse: 8,
            text: 'He who does not love does not know God, for God is love.'
          }]
        }
      },
      '1 Corinthians 13:4': {
        'KJV': {
          reference: '1 Corinthians 13:4',
          text: 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,',
          translation: 'KJV (Public Domain)',
          verses: [{
            book_id: '1 Corinthians',
            book_name: '1 Corinthians',
            chapter: 13,
            verse: 4,
            text: 'Charity suffereth long, and is kind; charity envieth not; charity vaunteth not itself, is not puffed up,'
          }]
        },
        'BSB': {
          reference: '1 Corinthians 13:4',
          text: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.',
          translation: 'BSB (Berean Study Bible)',
          verses: [{
            book_id: '1 Corinthians',
            book_name: '1 Corinthians',
            chapter: 13,
            verse: 4,
            text: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.'
          }]
        },
        'MNTB': {
          reference: '1 Corinthians 13:4',
          text: 'Love is patient, love is kind. It is not jealous; love does not brag and is not arrogant,',
          translation: 'MNTB (Majority Text Bible)',
          verses: [{
            book_id: '1 Corinthians',
            book_name: '1 Corinthians',
            chapter: 13,
            verse: 4,
            text: 'Love is patient, love is kind. It is not jealous; love does not brag and is not arrogant,'
          }]
        }
      }
    };
    
    const verse = localBibles[reference]?.[translation] || localBibles[reference]?.['KJV'];
    
    if (verse) {
      return verse;
    }
    
    return {
      reference: reference,
      text: 'Verse not found in local database. Please enter a valid verse reference.',
      translation: translation || 'KJV',
      verses: []
    };
  }
};

// Strong's Concordance Service - Etymology and original language
const strongsService = {
  baseURL: process.env.STRONGS_API_URL || 'https://api.scripture.com/strongs',
  apiKey: process.env.STRONGS_API_KEY,
  
  getHebrewWord: async (strongsNumber) => {
    console.log(`[Strong's] Fetching Hebrew word ${strongsNumber}`);
    // TODO: Implement Hebrew word fetch
    return null;
  },
  
  getGreekWord: async (strongsNumber) => {
    console.log(`[Strong's] Fetching Greek word ${strongsNumber}`);
    // TODO: Implement Greek word fetch
    return null;
  },
  
  getEtymology: async (strongsNumber) => {
    console.log(`[Strong's] Fetching etymology for ${strongsNumber}`);
    // TODO: Implement etymology fetch
    return null;
  }
};

// Commentary Service - Theological insights
const commentaryService = {
  baseURL: process.env.COMMENTARY_API_URL,
  apiKey: process.env.COMMENTARY_API_KEY,
  
  getCommentary: async (bookId, chapter, verse) => {
    console.log(`[Commentary] Fetching commentary for ${bookId} ${chapter}:${verse}`);
    // TODO: Implement commentary fetch
    return null;
  }
};

// Original Language Service - Hebrew/Greek/Aramaic
const originalLanguageService = {
  baseURL: process.env.LANG_API_URL,
  apiKey: process.env.LANG_API_KEY,
  
  getHebrewText: async (bookId, chapter, verse) => {
    console.log(`[Languages] Fetching Hebrew text`);
    // TODO: Implement Hebrew text fetch
    return null;
  },
  
  getGreekText: async (bookId, chapter, verse) => {
    console.log(`[Languages] Fetching Greek text`);
    // TODO: Implement Greek text fetch
    return null;
  }
};

// OpenAI Analysis Service - AI-powered verse analysis
const openaiService = {
  analyzeVerse: async (reference, verseText, originalLanguage) => {
    try {
      console.log(`[OpenAI] Analyzing verse ${reference}`);
      
      const prompt = `You are a biblical scholar and theologian specializing in languages and etymology.
      
A user is studying this verse:
Reference: ${reference}
Text: ${verseText}
Original Language: ${originalLanguage || 'Unknown'}

Please provide:
1. A clear, concise explanation of what this verse means
2. Key words and their etymology/original language meanings
3. The spiritual significance and application
4. Historical context if relevant

Keep explanations warm, encouraging, and accessible (under 150 words per section).`;

      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are Verse Roots, a warm, encouraging Bible study companion focused on spiritual etymology and clear understanding. Your tone is warm, respectful, uplifting, and accessible—never dogmatic or controversial.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500
      });

      return {
        analysis: response.data.choices[0].message.content,
        tokensUsed: response.data.usage.total_tokens
      };
    } catch (error) {
      console.error('OpenAI Analysis Error:', error.response?.data || error.message);
      throw error;
    }
  },

  analyzeOriginalLanguage: async (word, language, transliteration) => {
    try {
      console.log(`[OpenAI] Analyzing ${language} word: ${word}`);
      
      const prompt = `As a biblical language scholar, provide detailed analysis of this word:
      
Word: ${word}
Language: ${language}
Transliteration: ${transliteration}

Please provide:
1. Literal meaning
2. Etymology and word roots
3. Range of meanings in Scripture
4. Why this word was chosen here
5. Spiritual significance

Keep it clear and concise.`;

      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are an expert in biblical Hebrew, Greek, and Aramaic. Provide scholarly but accessible explanations.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      });

      return {
        wordAnalysis: response.data.choices[0].message.content,
        tokensUsed: response.data.usage.total_tokens
      };
    } catch (error) {
      console.error('OpenAI Word Analysis Error:', error.response?.data || error.message);
      throw error;
    }
  },

  askQuestion: async (reference, verseText, question) => {
    try {
      console.log(`[OpenAI] Answering question about ${reference}`);
      
      const response = await openaiClient.post('/chat/completions', {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are Verse Roots, a warm, encouraging Bible study companion. Answer questions about Scripture with warmth, clarity, and spiritual depth.'
          },
          {
            role: 'user',
            content: `Reference: ${reference}\nVerse: ${verseText}\n\nQuestion: ${question}`
          }
        ],
        temperature: 0.7,
        max_tokens: 800
      });

      return {
        answer: response.data.choices[0].message.content,
        tokensUsed: response.data.usage.total_tokens
      };
    } catch (error) {
      console.error('OpenAI Question Error:', error.response?.data || error.message);
      throw error;
    }
  }
};

// ==========================================
// ROUTES
// ==========================================

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Get verse with all available data
app.get('/api/verse/:reference', async (req, res) => {
  try {
    const { reference } = req.params;
    const { translation = 'KJV', includeEtymology, includeCommentary } = req.query;
    
    // Get verse from Bible API with translation
    const verseData = await bibleApiService.getVerse(reference, translation);
    
    if (!verseData || !verseData.text) {
      return res.status(404).json({ error: 'Verse not found' });
    }
    
    // Get other translations for comparison
    const otherTranslations = {
      'KJV': null,
      'BSB': null,
      'MNTB': null
    };
    
    // Fetch other translations if available
    for (const trans of Object.keys(otherTranslations)) {
      if (trans !== translation) {
        try {
          otherTranslations[trans] = await bibleApiService.getLocalVerse(reference, trans);
        } catch (e) {
          // Ignore fetch errors for additional translations
        }
      }
    }
    
    // Combine all available data
    const fullResponse = {
      reference: verseData.reference,
      text: verseData.text,
      translation: verseData.translation,
      availableTranslations: ['KJV', 'BSB', 'MNTB'],
      otherTranslations: otherTranslations,
      originalLanguage: {
        language: 'Hebrew/Greek',
        text: '',
        transliteration: ''
      },
      etymology: includeEtymology ? [] : undefined,
      commentary: includeCommentary ? {} : undefined,
      metadata: {
        fetchedAt: new Date().toISOString(),
        source: 'Bible-API.com (Public Domain)',
        requestedTranslation: translation
      }
    };
    
    res.json(fullResponse);
  } catch (error) {
    console.error('Verse fetch error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Search verses
app.get('/api/search', async (req, res) => {
  try {
    const { q, includeEtymology } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Query parameter "q" is required' });
    }
    
    const searchResults = await bibleApiService.searchVerses(q);
    
    const results = {
      query: q,
      results: searchResults.map(v => ({
        reference: `${v.book_name || v.book_id} ${v.chapter}:${v.verse}`,
        text: v.text,
        book: v.book_name || v.book_id,
        chapter: v.chapter,
        verse: v.verse
      })) || [],
      totalFound: searchResults.length,
      source: 'Bible-API.com (Public Domain)'
    };
    
    res.json(results);
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Get etymology for a word
app.get('/api/etymology/:strongsNumber', async (req, res) => {
  try {
    const { strongsNumber } = req.params;
    
    const etymologyData = {
      strongsNumber,
      originalTerm: '',
      transliteration: '',
      literalMeaning: '',
      nuance: '',
      usageInScripture: [],
      spiritualSignificance: ''
    };
    
    res.json(etymologyData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get commentary
app.get('/api/commentary/:reference', async (req, res) => {
  try {
    const { reference } = req.params;
    
    const commentaryData = {
      reference,
      commentary: [],
      sources: []
    };
    
    res.json(commentaryData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// OPENAI ENDPOINTS
// ==========================================

// Analyze verse with OpenAI
app.post('/api/analyze-verse', async (req, res) => {
  try {
    const { reference, text, originalLanguage } = req.body;
    
    if (!reference || !text) {
      return res.status(400).json({ error: 'Reference and text are required' });
    }
    
    const analysis = await openaiService.analyzeVerse(reference, text, originalLanguage);
    
    res.json({
      reference,
      analysis: analysis.analysis,
      tokensUsed: analysis.tokensUsed,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Verse analysis error:', error.message);
    res.status(500).json({ error: 'Failed to analyze verse', message: error.message });
  }
});

// Analyze original language word
app.post('/api/analyze-word', async (req, res) => {
  try {
    const { word, language, transliteration } = req.body;
    
    if (!word || !language) {
      return res.status(400).json({ error: 'Word and language are required' });
    }
    
    const analysis = await openaiService.analyzeOriginalLanguage(word, language, transliteration);
    
    res.json({
      word,
      language,
      transliteration,
      analysis: analysis.wordAnalysis,
      tokensUsed: analysis.tokensUsed,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Word analysis error:', error.message);
    res.status(500).json({ error: 'Failed to analyze word', message: error.message });
  }
});

// Ask question about a verse
app.post('/api/ask-question', async (req, res) => {
  try {
    const { reference, text, question } = req.body;
    
    if (!reference || !text || !question) {
      return res.status(400).json({ error: 'Reference, text, and question are required' });
    }
    
    const result = await openaiService.askQuestion(reference, text, question);
    
    res.json({
      reference,
      question,
      answer: result.answer,
      tokensUsed: result.tokensUsed,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Question error:', error.message);
    res.status(500).json({ error: 'Failed to answer question', message: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`✨ Verse Roots server running on port ${PORT}`);
  console.log('🔗 API endpoints ready for integration:');
  console.log('  GET  /api/verse/:reference');
  console.log('  GET  /api/search?q=query');
  console.log('  GET  /api/etymology/:strongsNumber');
  console.log('  GET  /api/commentary/:reference');
  console.log('');
  console.log('🤖 OpenAI Endpoints:');
  console.log('  POST /api/analyze-verse');
  console.log('  POST /api/analyze-word');
  console.log('  POST /api/ask-question');
});
