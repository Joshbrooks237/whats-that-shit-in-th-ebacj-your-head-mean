# Verse Roots - API Integration Guide

This document provides detailed instructions for integrating Bible study APIs into the Verse Roots application.

## Quick Start Checklist

- [ ] Choose and sign up for Bible API provider
- [ ] Obtain API keys for each service
- [ ] Add keys to `.env` file
- [ ] Implement service methods in `server.js`
- [ ] Test endpoint responses
- [ ] Deploy to production

## Phase 1: Bible Text API

### What It Does
Retrieves Bible verses in multiple translations

### Recommended Providers

#### Option A: Bible API (bible.com)
**Sign Up:** https://api.bible.com/docs
**Pros:**
- Free tier with good limits
- Multiple translations
- Simple REST API
- Good documentation

**Implementation:**
```javascript
// server.js
bibleApiService.getVerse = async (reference) => {
  try {
    // Parse reference: "John 3:16" → bookId, chapter, verse
    const response = await fetch(
      `${bibleApiService.baseURL}/verses/${reference}?translation=NIV`,
      {
        headers: {
          'Authorization': `Bearer ${bibleApiService.apiKey}`
        }
      }
    );
    return await response.json();
  } catch (error) {
    console.error('Bible API Error:', error);
    throw error;
  }
};
```

#### Option B: scripture.api.bible (DigitalBible)
**Sign Up:** https://app.scripture.api.bible
**Pros:**
- Professional grade
- Highest quality data
- Multiple languages
- Extensive translations

**Implementation:**
```javascript
bibleApiService.getVerse = async (bookId, chapter, verse) => {
  const verseId = `${bookId}.${chapter}.${verse}`;
  const response = await fetch(
    `${bibleApiService.baseURL}/verses/${verseId}`,
    {
      headers: {
        'api-key': bibleApiService.apiKey
      }
    }
  );
  const data = await response.json();
  return {
    text: data.content,
    reference: data.reference,
    translation: 'Bible Version'
  };
};
```

### Testing Your Integration

```bash
# Test in browser or with curl:
curl http://localhost:5000/api/verse/John%203:16?includeEtymology=true

# Expected response:
{
  "reference": "John 3:16",
  "text": "For God so loved the world...",
  "translation": "NIV"
}
```

## Phase 2: Etymology & Strong's

### What It Does
Provides Hebrew and Greek word meanings and roots

### Recommended Providers

#### Option A: Blue Letter Bible API
**Sign Up:** https://www.blueletterbible.org/api
**Pros:**
- Strong's integration built-in
- Hebrew and Greek
- Free and paid tiers
- Well-maintained

**Setup:**
```env
STRONGS_API_KEY=your_blb_api_key
STRONGS_API_URL=https://api.blueletterbible.org
```

**Implementation:**
```javascript
strongsService.getGreekWord = async (strongsNumber) => {
  const response = await fetch(
    `${strongsService.baseURL}/search/getVersion`,
    {
      method: 'POST',
      headers: {
        'x-api-key': strongsService.apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query: strongsNumber,
        version: 'NASB95'
      })
    }
  );
  return await response.json();
};
```

#### Option B: Logos Bible Software
**Sign Up:** https://www.logos.com/developers
**Pros:**
- Most comprehensive
- Professional commentaries
- Full library access
- Premium feature set

**Implementation:**
Contact Logos directly for API documentation

### Testing Etymology

```bash
# Test Strong's integration:
curl http://localhost:5000/api/etymology/G25

# Expected response:
{
  "strongsNumber": "G25",
  "originalTerm": "ἀγαπάω",
  "transliteration": "agapaō",
  "literalMeaning": "to love",
  "nuance": "divine love - unconditional"
}
```

## Phase 3: Commentary Data

### What It Does
Provides theological insights and explanations

### Recommended Providers

#### Option A: Bible.com Commentary
Integrated with Bible API
```javascript
commentaryService.getCommentary = async (reference) => {
  // Usually included in main Bible API response
  // Extract from verse data if available
};
```

#### Option B: Logos Commentary Library
**Setup:** Contact Logos for API access

**Implementation:**
```javascript
commentaryService.getCommentary = async (bookId, chapter, verse) => {
  const response = await fetch(
    `${commentaryService.baseURL}/commentary`,
    {
      headers: {
        'Authorization': `Bearer ${commentaryService.apiKey}`
      },
      body: JSON.stringify({
        reference: `${bookId} ${chapter}:${verse}`
      })
    }
  );
  return await response.json();
};
```

#### Option C: Build Manual Commentary
Create a local database of trusted commentary sources:

```javascript
// commentary-db.js
const commentaryDatabase = {
  'John 3:16': {
    historicalContext: 'Jesus speaking to Nicodemus...',
    mainTheme: 'God\'s redemptive love for humanity',
    spiritualApplication: 'Foundational verse on salvation...',
    sources: ['Matthew Henry Commentary', 'Spurgeon']
  }
};
```

## Phase 4: Original Language Text

### What It Does
Provides raw Hebrew, Greek, and Aramaic text with interlinears

### Recommended Providers

#### Option A: BibleHub Interlinear API
**Sign Up:** https://biblehub.com/interlinear/
**Implementation:**
```javascript
originalLanguageService.getGreekText = async (bookId, chapter, verse) => {
  // Fetch from biblehub or similar
  const response = await fetch(
    `https://biblehub.com/interlinear/${bookId}/${chapter}-${verse}.htm`
  );
  // Parse HTML for interlinear data
};
```

#### Option B: OpenText.org
Free biblical text data
```javascript
originalLanguageService.getGreekText = async (reference) => {
  const response = await fetch(
    `https://api.opentext.org/text/${reference}?language=greek`
  );
  return await response.json();
};
```

#### Option C: Septuaginta/UBS Data
Use existing scholarly repositories

## Integration Checklist

### Step 1: Choose Your Providers
- [ ] Bible Text: ____________
- [ ] Etymology: ____________
- [ ] Commentary: ____________
- [ ] Original Language: ____________

### Step 2: Get API Keys
For each provider:
- [ ] Create account
- [ ] Generate API key
- [ ] Note rate limits
- [ ] Document authentication method

### Step 3: Update Environment
```env
# Copy to .env
BIBLE_API_KEY=
BIBLE_API_URL=
STRONGS_API_KEY=
COMMENTARY_API_KEY=
LANG_API_KEY=
```

### Step 4: Implement Services
For each service in `server.js`:
- [ ] Add fetch logic
- [ ] Handle errors
- [ ] Format responses
- [ ] Add logging

### Step 5: Test Endpoints
```bash
npm run server
# In another terminal:
npm run dev
# Test in browser or with curl
```

### Step 6: Handle Errors
Implement error handling:
```javascript
try {
  const data = await fetchFromAPI();
  return formatResponse(data);
} catch (error) {
  console.error('API Error:', error);
  return {
    error: 'Unable to fetch data',
    message: error.message
  };
}
```

## Common Issues & Solutions

### Issue: 401 Unauthorized
**Solution:** Check API key is correct and not expired
```javascript
console.log('API Key:', process.env.YOUR_API_KEY); // Debug line
```

### Issue: 429 Rate Limited
**Solution:** Implement request throttling
```javascript
const pLimit = require('p-limit');
const limit = pLimit(5); // Max 5 concurrent requests
```

### Issue: Slow Response Times
**Solution:** Add caching layer
```javascript
const cache = new Map();
const getCachedVerse = (reference) => {
  if (cache.has(reference)) return cache.get(reference);
  // Fetch and cache
};
```

### Issue: Missing Data in Responses
**Solution:** Check API documentation and adjust parsing
```javascript
// Log full response to understand structure
console.log(JSON.stringify(data, null, 2));
```

## Performance Optimization

### Caching Strategy
```javascript
// server.js - Add simple caching
const verseCache = new Map();

app.get('/api/verse/:reference', async (req, res) => {
  const { reference } = req.params;
  
  // Check cache first
  if (verseCache.has(reference)) {
    return res.json(verseCache.get(reference));
  }
  
  // Fetch and cache
  const data = await fetchVerse(reference);
  verseCache.set(reference, data);
  res.json(data);
});
```

### Batch Requests
```javascript
// Get multiple verses in one request
app.post('/api/verses/batch', async (req, res) => {
  const { references } = req.body;
  const results = await Promise.all(
    references.map(ref => fetchVerse(ref))
  );
  res.json(results);
});
```

### CDN for Static Content
```javascript
// vite.config.js
export default {
  // ...
  build: {
    assetsDir: 'assets',
    assetsInlineLimit: 4096
  }
};
```

## Production Deployment

### Environment Setup
```bash
# Production .env
NODE_ENV=production
PORT=3000
BIBLE_API_KEY=prod_key_here
# ... other keys
```

### Rate Limiting
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### Monitoring
```javascript
// Add request logging
import morgan from 'morgan';
app.use(morgan('combined'));
```

## Support & Resources

- API Provider Documentation
- Server logs: `npm run server` with verbose output
- Browser DevTools Network tab
- Test tools: Postman, Insomnia, curl

## Next Steps

Once all APIs are integrated:

1. Build search functionality
2. Add verse comparison
3. Implement user authentication
4. Add study notes and bookmarks
5. Create study plans

---

**Ready to integrate? Start with Phase 1!**
