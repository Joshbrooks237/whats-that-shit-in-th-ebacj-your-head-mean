# Verse Roots 📖✨

A deep Bible study companion featuring spiritual etymology, original language insights, and multi-source theological commentary. Built with React, Node.js, and designed to integrate with multiple Scripture APIs.

## Features

- **📖 Multiple Bible Translations** - Search and study from various translations
- **🔤 Spiritual Etymology** - Explore Hebrew, Greek, and Aramaic word roots
- **💡 Theological Commentary** - Access insights from biblical scholars
- **🌐 API-Ready Architecture** - Scaffolded to integrate multiple data sources
- **🎨 Beautiful, Accessible UI** - Modern design with warm, inviting aesthetics
- **📱 Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

## Project Structure

```
verse-translator/
├── src/
│   ├── components/
│   │   ├── VerseSearch.jsx      # Search interface with options
│   │   ├── VerseDisplay.jsx     # Main verse display component
│   │   ├── EtymologyPanel.jsx   # Etymology and word study
│   │   └── CommentaryPanel.jsx  # Theological commentary
│   ├── App.jsx                  # Main app container
│   ├── App.css                  # Styling
│   ├── index.jsx                # React entry point
│   └── index.css                # Global styles
├── server.js                    # Express backend with API integration
├── package.json                 # Dependencies and scripts
├── vite.config.js              # Vite bundler configuration
├── index.html                  # HTML entry point
├── .env.example                # Environment variables template
└── README.md                   # This file
```

## Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Basic understanding of React and Express

### Installation

1. **Clone or navigate to the project:**
```bash
cd "verse translator"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Set up environment variables:**
```bash
cp .env.example .env
# Edit .env with your API keys
```

4. **Start the development environment:**

**Terminal 1 - Backend Server:**
```bash
npm run server
# Server will run on http://localhost:5000
```

**Terminal 2 - Frontend Dev Server:**
```bash
npm run dev
# Frontend will run on http://localhost:3000
```

5. **Open your browser:**
Navigate to `http://localhost:3000`

## API Integration Guide

### Current Architecture

The backend is structured with service layers ready for integration:

#### 1. **Bible API Service** (`server.js` lines 23-35)
Handles Bible text retrieval and searching
- **Provider**: scripture.api.bible or similar
- **Key Functions**:
  - `getVerse(bookId, chapter, verse)` - Fetch specific verse
  - `searchVerses(query)` - Search across all verses

#### 2. **Strong's Concordance Service** (`server.js` lines 37-55)
Provides etymology and original language data
- **Key Functions**:
  - `getHebrewWord(strongsNumber)` - OT Hebrew etymology
  - `getGreekWord(strongsNumber)` - NT Greek etymology
  - `getEtymology(strongsNumber)` - Full word analysis

#### 3. **Commentary Service** (`server.js` lines 57-67)
Theological insights and explanations
- **Key Functions**:
  - `getCommentary(bookId, chapter, verse)` - Scholar commentary

#### 4. **Original Language Service** (`server.js` lines 69-81)
Raw Hebrew, Greek, and Aramaic text
- **Key Functions**:
  - `getHebrewText(bookId, chapter, verse)` - Original OT text
  - `getGreekText(bookId, chapter, verse)` - Original NT text

### Recommended Bible APIs

1. **Bible API (bible.com/api)**
   - Free tier available
   - Multiple translations
   - Good documentation

2. **api.scripture.api.bible**
   - Comprehensive
   - High quality data
   - Requires registration

3. **OpenBible API**
   - Lightweight
   - Good for searching

### Recommended Etymology Sources

1. **Blue Letter Bible API**
   - Strong's integration
   - Hebrew and Greek
   - Well-maintained

2. **Logos Bible Software API**
   - Professional grade
   - Extensive commentaries
   - Premium service

3. **abiblez.com**
   - Free Strong's data
   - Good for learning

### Implementing a Service

Example: Connecting the Bible API service

```javascript
// server.js - Update bibleApiService.getVerse()

bibleApiService.getVerse = async (bookId, chapter, verse) => {
  try {
    const response = await fetch(
      `${bibleApiService.baseURL}/verses/${bookId}.${chapter}.${verse}`,
      {
        headers: {
          'api-key': bibleApiService.apiKey
        }
      }
    );
    const data = await response.json();
    return {
      text: data.content,
      translation: data.version,
      reference: `${bookId} ${chapter}:${verse}`
    };
  } catch (error) {
    console.error('Bible API Error:', error);
    return null;
  }
};
```

## API Endpoints

### Frontend Routes (React Router ready for expansion)
- `GET /` - Main app
- `GET /api/verse/:reference` - Get verse with metadata
- `GET /api/search?q=query` - Search verses
- `GET /api/etymology/:strongsNumber` - Word etymology
- `GET /api/commentary/:reference` - Commentary data

### Response Formats

**Verse Response:**
```json
{
  "reference": "John 3:16",
  "text": "For God so loved the world...",
  "translation": "NIV",
  "originalLanguage": {
    "language": "Greek",
    "text": "ἠγάπησεν ὁ θεός",
    "transliteration": "ēgápēsen ho theós"
  },
  "etymology": [],
  "commentary": {},
  "metadata": {
    "fetchedAt": "2024-01-26T12:00:00Z"
  }
}
```

**Etymology Response:**
```json
{
  "strongsNumber": "G25",
  "originalTerm": "ἀγαπάω",
  "transliteration": "agapaō",
  "literalMeaning": "to love, to show affection",
  "nuance": "divine love - unconditional, sacrificial",
  "usageInScripture": [
    "John 3:16 - God's love for the world",
    "1 John 4:8 - God is love"
  ],
  "spiritualSignificance": "Represents God's perfect, self-giving love"
}
```

## Design Principles

The application follows these Verse Roots principles:

### Tone & Messaging
- 🎯 Warm, encouraging, and accessible
- 📚 Faithful to Scripture
- 🧠 Clear and educational
- ❌ Never dogmatic or controversial

### Content Structure
- Short, focused explanations (under 150 words)
- Simple, modern English
- Clear formatting (bullets, lists)
- Personal takeaways and applications
- Proper sourcing and attribution

### User Experience
- Intuitive navigation
- Fast response times
- Beautiful typography
- Accessible colors and contrast
- Mobile-first responsive design

## Development Roadmap

### Phase 1: API Integration (Current)
- [ ] Integrate primary Bible API
- [ ] Connect Strong's service
- [ ] Wire up commentary provider
- [ ] Test data flow

### Phase 2: Enhanced Features
- [ ] User authentication
- [ ] Study notes and bookmarks
- [ ] Verse comparison views
- [ ] Search history

### Phase 3: Advanced Features
- [ ] Topical studies
- [ ] Word frequency analysis
- [ ] Study plans
- [ ] Community features

## Technologies Used

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **CSS3** - Styling with custom properties

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **Axios** - HTTP client
- **CORS** - Cross-origin requests
- **Helmet** - Security headers

### Dev Tools
- **ESLint** - Code quality
- **Prettier** - Code formatting
- **Tailwind** - Utility CSS (optional enhancement)

## Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Bible API
BIBLE_API_URL=https://api.provider.com
BIBLE_API_KEY=your_key_here

# Strong's Service
STRONGS_API_URL=https://strongs.provider.com
STRONGS_API_KEY=your_key_here

# Commentary
COMMENTARY_API_URL=https://commentary.provider.com
COMMENTARY_API_KEY=your_key_here

# Original Language
LANG_API_URL=https://language.provider.com
LANG_API_KEY=your_key_here

# Server
PORT=5000
NODE_ENV=development
```

## Scripts

```bash
# Start development frontend
npm run dev

# Start backend server
npm run server

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint

# Format code
npm run format
```

## Performance Considerations

1. **API Caching** - Cache frequently accessed verses
2. **Lazy Loading** - Load etymology/commentary on demand
3. **Pagination** - For search results
4. **Compression** - Enable gzip on server
5. **CDN** - Serve static assets from CDN

## Security Best Practices

1. ✅ API keys stored in `.env`
2. ✅ Helmet.js for security headers
3. ✅ CORS configured
4. ✅ Input validation ready
5. ✅ Rate limiting (to implement)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Contributing

When adding new features:

1. Follow the existing component structure
2. Maintain the warm, accessible tone
3. Update documentation
4. Test across devices
5. Keep API integrations modular

## License

This project is open source and available under the MIT License.

## Resources

### Bible Study Resources
- [Blue Letter Bible](https://www.blueletterbible.org)
- [Bible.com](https://www.bible.com)
- [Logos Bible Software](https://www.logos.com)

### API Documentation
- [Scripture API Documentation](https://api.scripture.api.bible/docs)
- [Strong's Concordance Data](https://www.blueletterbible.org/search/help)

### Development
- [React Documentation](https://react.dev)
- [Express Documentation](https://expressjs.com)
- [Vite Documentation](https://vitejs.dev)

## Support & Questions

For issues, questions, or suggestions:
1. Check the API integration guide
2. Review the component structure
3. Test with the provided `.env.example`

---

**Built with ❤️ for deep Scripture study**
