# OpenAI Integration Guide - Verse Roots

## What's New

Your Verse Roots application now has **AI-powered Bible analysis** using OpenAI's GPT-4 model!

This allows you to:
- Get intelligent explanations of any verse
- Ask questions about verses in natural language
- Understand the original Hebrew/Greek meanings
- Explore spiritual applications

## How It Works

### Three New Features

#### 1. **Verse Analysis** (Auto-generated insights)
- Click "🤖 AI Analysis" tab after searching a verse
- Click "Analyze This Verse"
- Get AI-powered explanation covering:
  - Clear meaning
  - Key words and etymology
  - Spiritual significance
  - Historical context

#### 2. **Ask Questions** (Interactive Q&A)
- In the "🤖 AI Analysis" tab, click "❓ Ask Questions"
- Type any question about the verse, such as:
  - "What does this verse mean in the original Greek?"
  - "How can I apply this to my life today?"
  - "Why did Jesus say this to the disciples?"
  - "What's the historical context?"
- Get personalized, thoughtful answers

#### 3. **Word Analysis** (Etymology)
- Via API: POST to `/api/analyze-word`
- Analyze original language words
- Get etymology and spiritual significance

## New API Endpoints

### Endpoint 1: Analyze Verse
```bash
POST /api/analyze-verse
Content-Type: application/json

{
  "reference": "John 3:16",
  "text": "For God so loved the world...",
  "originalLanguage": "Greek"
}
```

**Response:**
```json
{
  "reference": "John 3:16",
  "analysis": "Full AI analysis here...",
  "tokensUsed": 1234,
  "timestamp": "2024-01-26T12:00:00Z"
}
```

### Endpoint 2: Ask Question
```bash
POST /api/ask-question
Content-Type: application/json

{
  "reference": "John 3:16",
  "text": "For God so loved the world...",
  "question": "What does 'agape' mean in this context?"
}
```

**Response:**
```json
{
  "reference": "John 3:16",
  "question": "What does 'agape' mean in this context?",
  "answer": "AI answer here...",
  "tokensUsed": 987,
  "timestamp": "2024-01-26T12:00:00Z"
}
```

### Endpoint 3: Analyze Word
```bash
POST /api/analyze-word
Content-Type: application/json

{
  "word": "ἀγαπάω",
  "language": "Greek",
  "transliteration": "agapaō"
}
```

**Response:**
```json
{
  "word": "ἀγαπάω",
  "language": "Greek",
  "transliteration": "agapaō",
  "analysis": "Word analysis here...",
  "tokensUsed": 756,
  "timestamp": "2024-01-26T12:00:00Z"
}
```

## Configuration

Your `.env` file should have:
```env
OPENAI_API_KEY=sk-proj-your-key-here
```

The API key is already set up in your `.env` file.

## Features

### Smart Prompting
The AI is configured to:
- Maintain warm, encouraging tone (matching Verse Roots philosophy)
- Be scholarly but accessible
- Focus on spiritual significance
- Avoid dogmatism or controversy
- Keep explanations concise

### Response Quality
- Uses GPT-4 for highest quality
- Temperature set to 0.7 (balanced creativity)
- Max tokens per request: 1500-2000
- Tracks token usage for cost management

### Error Handling
- Graceful error messages if API fails
- Clear feedback to user
- Proper HTTP status codes
- Logs all errors to console

## Usage Examples

### Example 1: Analyze John 3:16
1. Search for "John 3:16"
2. Click "🤖 AI Analysis" tab
3. Click "Analyze This Verse"
4. Wait for analysis
5. Read comprehensive explanation

### Example 2: Ask About Original Language
1. Search for a verse
2. Go to "🤖 AI Analysis" tab
3. Click "❓ Ask Questions"
4. Type: "What is the Greek word for love here and what does it mean?"
5. Get detailed etymology

### Example 3: Spiritual Application
1. Search for verse
2. In "AI Analysis" tab, ask
3. Type: "How should I apply this verse to my daily life?"
4. Get personalized spiritual guidance

## Cost Considerations

OpenAI API usage is billed per token:
- Analysis request: ~1,000-1,500 tokens
- Question response: ~700-1,000 tokens
- Each request costs roughly $0.01-0.05

For frequent use, consider:
- Caching popular verses
- Setting token limits
- Using GPT-3.5-turbo (cheaper but lower quality)

## Customization

### Change Model
In `server.js`, change the model in any of these:
```javascript
model: 'gpt-4'  // Current
// Or use cheaper model:
model: 'gpt-3.5-turbo'
```

### Adjust Temperature
In `server.js`, change temperature (0-2):
```javascript
temperature: 0.7  // Balanced
// 0 = deterministic, repetitive
// 1 = creative but coherent
// 2 = very creative, potentially incoherent
```

### Change Max Tokens
```javascript
max_tokens: 1500  // Current
// Reduce for shorter responses
// Increase for longer responses
```

### Customize System Prompt
Change the system message in any endpoint:
```javascript
role: 'system',
content: 'Your custom prompt here...'
```

## Troubleshooting

### Issue: "Failed to analyze verse"
**Solution:**
1. Check OpenAI API key in `.env`
2. Verify key is valid and has credits
3. Check rate limits (OpenAI limits concurrent requests)
4. See browser console (F12) for full error

### Issue: Slow Response
**Solution:**
- OpenAI API can take 2-5 seconds
- This is normal
- Consider caching frequently requested verses
- Use GPT-3.5-turbo for faster responses

### Issue: Empty Response
**Solution:**
- Check that verse text is provided
- Verify API key is valid
- Look at console logs
- Retry request

## Advanced Features (Future)

You can extend this to:
- **Caching** - Store analyzed verses
- **Custom Prompts** - Different study modes
- **Export** - Save analyses as PDF
- **Multiple Languages** - Support other languages
- **Conversation Memory** - Context across questions
- **Streaming** - Real-time response streaming

## API Documentation

### Full System Prompt
The AI operates with this system instruction:

```
You are Verse Roots, a warm, encouraging Bible study companion. 
Your tone is warm, respectful, uplifting, and accessible—never 
dogmatic or controversial. Always stay faithful to Scripture.

When analyzing verses, consider:
- Spiritual etymology and word roots
- Original language significance
- Clear understanding and application
- Warm, accessible explanations
- Scholarly but not overly academic approach
```

## Integration Examples

### React Component Usage
```javascript
// In AIAnalysisPanel.jsx
const handleAnalyzeVerse = async () => {
  const response = await fetch(
    'http://localhost:5000/api/analyze-verse',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        reference: verse.reference,
        text: verse.text,
        originalLanguage: verse.originalLanguage?.language
      })
    }
  );
  
  const data = await response.json();
  setAnalysisResult(data.analysis);
};
```

### Curl Testing
```bash
# Test analyze verse endpoint
curl -X POST http://localhost:5000/api/analyze-verse \
  -H "Content-Type: application/json" \
  -d '{
    "reference": "John 3:16",
    "text": "For God so loved the world...",
    "originalLanguage": "Greek"
  }'

# Test ask question endpoint
curl -X POST http://localhost:5000/api/ask-question \
  -H "Content-Type: application/json" \
  -d '{
    "reference": "John 3:16",
    "text": "For God so loved the world...",
    "question": "What does this mean?"
  }'

# Test analyze word endpoint
curl -X POST http://localhost:5000/api/analyze-word \
  -H "Content-Type: application/json" \
  -d '{
    "word": "agapao",
    "language": "Greek",
    "transliteration": "agapaō"
  }'
```

## Next Steps

1. ✅ OpenAI integration is ready
2. Get real Bible text from an API (see API-INTEGRATION.md)
3. Combine with etymology APIs for complete experience
4. Deploy to production
5. Add more AI features

## Support

For issues:
1. Check `.env` has correct API key
2. Look at browser console (F12) for errors
3. Check server logs
4. Test endpoint with curl
5. Verify OpenAI account has credits

---

**Your Verse Roots app now has AI-powered intelligence! 🤖📖**

Start analyzing verses with depth and warmth.
