# Verse Roots Architecture & Development Guide

## Project Overview

Verse Roots is a full-stack Bible study application with a React frontend, Node.js backend, and a scalable API integration layer. The architecture is designed to be modular, extensible, and ready for multiple data sources.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      Browser (Frontend)                     │
│                    React 18 + Vite App                      │
│   ┌────────────────────────────────────────────────────┐    │
│   │  App.jsx (Main Container)                         │    │
│   │  ├─ VerseSearch (Input & Options)                │    │
│   │  ├─ VerseDisplay (Main Content)                  │    │
│   │  ├─ EtymologyPanel (Word Studies)                │    │
│   │  └─ CommentaryPanel (Theological)                │    │
│   └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                           ↕ (HTTP)
┌─────────────────────────────────────────────────────────────┐
│                    Backend Server                           │
│                 Express.js + Node.js                        │
│   ┌────────────────────────────────────────────────────┐    │
│   │  API Routes (/api/verse, /api/search, etc.)      │    │
│   │  ├─ Reference Parser                              │    │
│   │  ├─ Data Aggregator                               │    │
│   │  └─ Error Handling                                │    │
│   └────────────────────────────────────────────────────┘    │
│   ┌────────────────────────────────────────────────────┐    │
│   │  API Service Layer (server.js)                    │    │
│   │  ├─ bibleApiService                              │    │
│   │  ├─ strongsService                               │    │
│   │  ├─ commentaryService                            │    │
│   │  └─ originalLanguageService                      │    │
│   └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                           ↕ (HTTP/REST)
┌─────────────────────────────────────────────────────────────┐
│                  External API Providers                     │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  Bible Text APIs        Etymology APIs             │    │
│  │  - bible.com/api        - Blue Letter Bible        │    │
│  │  - scripture.api.bible  - Strong's Concordance    │    │
│  │                                                     │    │
│  │  Commentary APIs        Language APIs              │    │
│  │  - Logos                - BibleHub                 │    │
│  │  - Various              - OpenText                 │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

## File Structure Explained

```
verse-translator/
│
├── Frontend (React Application)
│   ├── src/
│   │   ├── App.jsx                    # Main app component with state
│   │   ├── App.css                    # Global styles & design system
│   │   ├── index.jsx                  # React entry point
│   │   ├── index.css                  # Base styles
│   │   └── components/                # Reusable React components
│   │       ├── VerseSearch.jsx        # Search input & options
│   │       ├── VerseDisplay.jsx       # Verse text display
│   │       ├── EtymologyPanel.jsx     # Word etymology viewer
│   │       └── CommentaryPanel.jsx    # Commentary display
│   ├── index.html                     # HTML entry point
│   ├── vite.config.js                 # Vite build configuration
│   └── tailwind.config.js             # Tailwind CSS setup (optional)
│
├── Backend (Express Server)
│   ├── server.js                      # Express app + API services
│   └── .env                           # API keys & configuration
│
├── Configuration
│   ├── package.json                   # Dependencies & scripts
│   ├── .env.example                   # Environment template
│   ├── .gitignore                     # Git ignore rules
│   ├── postcss.config.js              # PostCSS configuration
│
└── Documentation
    ├── README.md                      # Complete documentation
    ├── QUICKSTART.md                  # Getting started guide
    ├── API-INTEGRATION.md             # API integration guide
    └── DEVELOPMENT.md                 # This file
```

## Development Workflow

### 1. Start Backend Service

The backend runs on port 5000 and serves as the middle layer between the frontend and external APIs.

```bash
npm run server
```

**What it does:**
- Initializes Express server
- Sets up CORS and security headers
- Registers API routes
- Loads environment variables from `.env`

**Key endpoints ready for implementation:**
- `GET /api/verse/:reference` - Fetch verse data
- `GET /api/search?q=query` - Search functionality
- `GET /api/etymology/:strongsNumber` - Word studies
- `GET /api/commentary/:reference` - Commentary data

### 2. Start Frontend Development Server

The frontend runs on port 3000 with hot module replacement.

```bash
npm run dev
```

**What it does:**
- Launches Vite dev server
- Enables hot refresh on code changes
- Proxies API calls to http://localhost:5000

**Key behaviors:**
- Edit any React file → auto-refresh in browser
- Edit CSS → instant style updates
- Edit backend → manual server restart needed

### 3. Development Cycle

1. **Frontend changes** → See instantly (browser auto-refreshes)
2. **Backend changes** → Stop server, restart, refresh browser
3. **API integration** → Update service in `server.js`, test with curl/Postman

## Component Architecture

### App.jsx (Main Container)

**Responsibilities:**
- Manages overall app state
- Handles verse search flow
- Switches between tabs
- Manages options (translation, etymology, commentary)

**State:**
```javascript
const [verse, setVerse] = useState(null);        // Currently displayed verse
const [loading, setLoading] = useState(false);   // Loading indicator
const [error, setError] = useState(null);        // Error message
const [activeTab, setActiveTab] = useState('verse'); // Current tab
const [options, setOptions] = useState({...});   // User preferences
```

**Key Methods:**
```javascript
fetchVerse(reference)  // Calls backend API with reference
```

### VerseSearch.jsx

**Responsibilities:**
- Verse reference input
- Options checkboxes
- Translation selector
- Search submission

**Props:**
```javascript
{
  onSearch: (reference) => void,        // Callback when searching
  loading: boolean,                     // Show loading state
  options: { ... },                     // Current options
  setOptions: (newOptions) => void      // Update options
}
```

### VerseDisplay.jsx

**Responsibilities:**
- Show verse text
- Display translation badge
- Show original language preview
- Display metadata

**Props:**
```javascript
{
  verse: {
    reference: string,
    text: string,
    translation: string,
    originalLanguage: { language, text, transliteration },
    metadata: { fetchedAt }
  }
}
```

### EtymologyPanel.jsx

**Responsibilities:**
- Display word-by-word etymology
- Show Strong's numbers
- Display usage examples
- Show spiritual significance

**Props:**
```javascript
{
  verse: {
    etymology: [{
      strongsNumber,
      originalTerm,
      transliteration,
      literalMeaning,
      nuance,
      usageExamples,
      spiritualSignificance
    }, ...]
  }
}
```

### CommentaryPanel.jsx

**Responsibilities:**
- Show historical context
- Display main themes
- Show spiritual applications
- List sources

**Props:**
```javascript
{
  verse: {
    commentary: {
      historicalContext: string,
      mainTheme: string,
      spiritualApplication: string,
      sources: [string]
    }
  }
}
```

## Backend Service Layer (server.js)

### API Service Objects

Each service is designed to handle communication with external APIs. They follow a consistent pattern:

```javascript
const serviceObject = {
  baseURL: process.env.SERVICE_URL,
  apiKey: process.env.SERVICE_KEY,
  
  methodName: async (params) => {
    try {
      const response = await fetch(/* ... */);
      return formatResponse(response);
    } catch (error) {
      console.error('Service Error:', error);
      throw error;
    }
  }
};
```

### Service Implementation Pattern

**1. Bible API Service (Line 23)**
```javascript
bibleApiService = {
  getVerse(bookId, chapter, verse) // Get verse text
  searchVerses(query)                // Search across Bible
}
```

**2. Strong's Service (Line 37)**
```javascript
strongsService = {
  getHebrewWord(strongsNumber)  // OT etymology
  getGreekWord(strongsNumber)   // NT etymology
  getEtymology(strongsNumber)   // Full analysis
}
```

**3. Commentary Service (Line 57)**
```javascript
commentaryService = {
  getCommentary(bookId, chapter, verse) // Theological insights
}
```

**4. Language Service (Line 69)**
```javascript
originalLanguageService = {
  getHebrewText(bookId, chapter, verse)  // OT original
  getGreekText(bookId, chapter, verse)   // NT original
}
```

### Route Implementation Pattern

Each API endpoint follows this pattern:

```javascript
app.get('/api/endpoint/:param', async (req, res) => {
  try {
    const { param } = req.params;
    const data = await serviceMethod(param);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## Data Flow Example

**User searches for "John 3:16":**

1. **Frontend** (`VerseSearch.jsx`)
   - User types "John 3:16"
   - User clicks Search
   - Calls `onSearch("John 3:16")`

2. **App Container** (`App.jsx`)
   - `fetchVerse("John 3:16")` is called
   - Sets `loading = true`
   - Makes fetch to `http://localhost:5000/api/verse/John%203:16`

3. **Backend** (`server.js`)
   - Route handler receives request
   - Parses verse reference
   - Calls multiple services:
     - `bibleApiService.getVerse()` → Bible text
     - `strongsService.getEtymology()` → Word meanings
     - `commentaryService.getCommentary()` → Insights
     - `originalLanguageService.getGreekText()` → Original

4. **Response Building**
   - Aggregates all service responses
   - Formats into standardized structure
   - Returns JSON to frontend

5. **Frontend Display**
   - Response received
   - Sets `verse = response`
   - Sets `loading = false`
   - Components re-render with new data
   - User sees verse in browser

## Styling System

The design uses a custom CSS system with CSS variables for easy theming:

```css
:root {
  --primary: #2c3e50;      /* Main text and headings */
  --secondary: #5d7b8c;    /* Secondary text */
  --accent: #d4a574;       /* Buttons and highlights */
  --accent-light: #e8c8a0; /* Light highlights */
  --success: #27ae60;       /* Success states */
  --error: #e74c3c;         /* Error states */
  --bg-light: #f5f2ed;      /* Background */
  --bg-white: #ffffff;      /* Cards and panels */
  --text-dark: #1a1a1a;     /* Text */
  --text-secondary: #555;   /* Secondary text */
  --border: #d4cfc9;        /* Borders */
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.12);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.15);
}
```

### Customizing Colors

To change the entire color scheme, update `:root` in `src/App.css`:

```css
:root {
  --primary: #your-main-color;
  --accent: #your-accent-color;
  /* ... etc ... */
}
```

## Adding New Features

### Adding a New Component

1. **Create file** in `src/components/NewComponent.jsx`
2. **Import in** `App.jsx`
3. **Add to JSX** in appropriate location
4. **Pass props** as needed

```jsx
// src/components/NewComponent.jsx
export default function NewComponent({ data }) {
  return (
    <div>
      {/* Your component JSX */}
    </div>
  );
}
```

### Adding a New API Endpoint

1. **Add service** in `server.js` (line ~70)
2. **Add route** after other routes (line ~100)
3. **Test with curl** or browser

```javascript
// server.js
app.get('/api/newfeature/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const data = await newService(id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Adding New Styling

Add styles to `src/App.css` in appropriate section:

```css
/* Add to bottom of App.css */
.new-component {
  background: var(--bg-white);
  padding: 1rem;
  border-radius: 8px;
  /* ... */
}
```

## Testing During Development

### Browser Testing

1. Open DevTools (F12)
2. Network tab - see API calls
3. Console tab - see errors/logs
4. Lighthouse tab - performance

### API Testing

```bash
# Test verse endpoint
curl 'http://localhost:5000/api/verse/John%203:16'

# Test search
curl 'http://localhost:5000/api/search?q=love'

# Test etymology
curl 'http://localhost:5000/api/etymology/G25'
```

### Manual Logging

Add to backend:
```javascript
console.log('DEBUG: verse =', verse);
console.log('DEBUG: response =', JSON.stringify(data, null, 2));
```

## Performance Considerations

### Frontend Optimization

1. **Component Memoization** - Use `React.memo()` for expensive renders
2. **Lazy Loading** - Load etymology/commentary on tab click (already implemented)
3. **Input Debouncing** - Prevent search spam (to implement)

### Backend Optimization

1. **Caching** - Store frequently accessed verses
2. **Connection Pooling** - Reuse HTTP connections
3. **Rate Limiting** - Prevent API abuse (to implement)
4. **Async Processing** - Use Promise.all() for parallel requests

## Debugging Tips

### Frontend Issues

```javascript
// Add to App.jsx for debugging
useEffect(() => {
  console.log('Verse updated:', verse);
  console.log('Error:', error);
  console.log('Loading:', loading);
}, [verse, error, loading]);
```

### Backend Issues

```javascript
// Add to server.js services
console.log('API Request:', {
  url: apiUrl,
  method: 'GET',
  timestamp: new Date().toISOString()
});
```

### Network Issues

Check browser Network tab (F12):
- **Red requests** = Failed
- **Check headers** = Auth issues
- **Check response** = API error message

## Environment Variables

Create `.env` file (copy from `.env.example`):

```env
# API Keys
BIBLE_API_KEY=your_key
STRONGS_API_KEY=your_key
COMMENTARY_API_KEY=your_key
LANG_API_KEY=your_key

# URLs
BIBLE_API_URL=https://api.endpoint
STRONGS_API_URL=https://strongs.endpoint

# Server
PORT=5000
NODE_ENV=development
```

## Next Steps in Development

1. **Implement Bible API** → See `API-INTEGRATION.md`
2. **Add Search Functionality** → Enhance VerseSearch component
3. **Implement Caching** → Add to server.js routes
4. **Add User Authentication** → Add login/user management
5. **Add Study Features** → Notes, bookmarks, plans

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Port in use | Change PORT in .env or vite.config.js |
| CORS errors | Check server.js cors() middleware |
| API 401 | Check API key in .env |
| Blank page | Check browser console (F12) for errors |
| Slow requests | Add caching, reduce API calls |

## Resources

- **React Docs**: https://react.dev
- **Express Docs**: https://expressjs.com
- **Vite Docs**: https://vitejs.dev
- **MDN CSS**: https://developer.mozilla.org/en-US/docs/Web/CSS

---

**Ready to develop? Start with `QUICKSTART.md` for setup!**
