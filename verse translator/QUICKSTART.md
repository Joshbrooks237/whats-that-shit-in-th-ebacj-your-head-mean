# 🚀 Quick Start Guide - Verse Roots

Get your Bible study application up and running in 5 minutes!

## Prerequisites

✅ **Required:**
- Node.js 16+ ([Download](https://nodejs.org))
- npm or yarn (comes with Node.js)
- A code editor (VS Code recommended)

✅ **Optional:**
- API keys from one Bible API provider (free options available)

## Installation (< 2 minutes)

### 1. Navigate to project directory
```bash
cd "verse translator"
```

### 2. Install dependencies
```bash
npm install
```

This installs:
- React 18 (frontend framework)
- Express (backend server)
- Vite (build tool)
- And other utilities

### 3. Create environment file
```bash
cp .env.example .env
```

At this point, the app will run with mock data (no API keys needed yet).

## Running the Application (< 1 minute)

### Terminal 1: Start Backend
```bash
npm run server
```

You'll see:
```
✨ Verse Roots server running on port 5000
🔗 API endpoints ready for integration:
  GET  /api/verse/:reference
  GET  /api/search?q=query
  GET  /api/etymology/:strongsNumber
  GET  /api/commentary/:reference
```

### Terminal 2: Start Frontend
```bash
npm run dev
```

You'll see:
```
  VITE v5.0.0  ready in 152 ms

  ➜  Local:   http://localhost:3000/
```

### 3. Open in Browser
Click or paste `http://localhost:3000` into your browser

🎉 **You now have a working Bible study app!**

## What You Can Do Now

### Try These Actions:

1. **Search for a Verse**
   - Type: "John 3:16"
   - Click "Search"
   - See verse display (currently mock data)

2. **Toggle Options**
   - Check "Include Etymology"
   - Check "Include Commentary"
   - Change translation

3. **Explore the UI**
   - Click "Verse" tab
   - Click "Etymology" tab
   - Click "Commentary" tab

## Next Steps

### Option A: Add Your First API (10-15 minutes)

1. **Get a Free Bible API Key**
   - Visit [bible.com/api](https://api.bible.com)
   - Sign up for free tier
   - Copy your API key

2. **Add to `.env`**
   ```env
   BIBLE_API_KEY=your_key_here
   BIBLE_API_URL=https://api.scripture.api.bible/v1
   ```

3. **Implement in `server.js`** (See `API-INTEGRATION.md`)

4. **Test the endpoint**
   ```bash
   curl http://localhost:5000/api/verse/John%203:16
   ```

### Option B: Customize the UI

Edit `src/App.css` to change:
- Colors (modify `:root` color variables)
- Fonts
- Spacing
- Breakpoints

### Option C: Add More Features

Explore the component structure:
```
src/components/
├── VerseSearch.jsx    # Search interface
├── VerseDisplay.jsx   # Main display
├── EtymologyPanel.jsx # Etymology info
└── CommentaryPanel.jsx # Commentary
```

Add new features by:
1. Creating new components in `src/components/`
2. Adding new routes in `App.jsx`
3. Updating `server.js` with new endpoints

## Helpful Commands

```bash
# Start everything (requires two terminals)
npm run server      # Terminal 1
npm run dev         # Terminal 2

# Build for production
npm run build

# Run linting
npm run lint

# Format code with Prettier
npm run format

# Preview production build
npm run preview
```

## Project Structure Quick Reference

```
verse-translator/
├── src/
│   ├── components/      ← Reusable UI components
│   ├── App.jsx          ← Main app (edit for layout)
│   └── App.css          ← Styling
├── server.js            ← Backend with API services
├── package.json         ← Dependencies
├── vite.config.js       ← Build config
├── .env                 ← Your API keys (created)
├── README.md            ← Full documentation
└── API-INTEGRATION.md   ← API integration guide
```

## Troubleshooting

### "Cannot find module" error
```bash
npm install
```

### Port 5000 already in use
```bash
# Change in server.js line 5:
const PORT = process.env.PORT || 5001;  // Try different port
```

### Port 3000 already in use
```bash
# Change in vite.config.js:
server: {
  port: 3001,  // Different port
}
```

### Blank page on http://localhost:3000
1. Check browser console (F12) for errors
2. Ensure both `npm run server` and `npm run dev` are running
3. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### API endpoint errors
1. Ensure `npm run server` is running on port 5000
2. Check network tab in DevTools (F12)
3. Look for CORS errors - backend should handle this

## Common Customizations

### Change Colors
Edit `src/App.css` top section:
```css
:root {
  --primary: #2c3e50;     /* Dark blue */
  --accent: #d4a574;      /* Gold */
  --bg-light: #f5f2ed;    /* Cream */
}
```

### Change Welcome Message
Edit `src/App.jsx` around line 90:
```jsx
<h2>Your Title Here</h2>
<p>Your custom message</p>
```

### Add New Translation Option
Edit `src/components/VerseSearch.jsx`:
```jsx
<option value="AMP">Amplified Bible</option>
```

## Performance Tips

1. **Browser DevTools** (F12)
   - Use Network tab to see API calls
   - Console shows error messages
   - Lighthouse tab for performance

2. **API Response Time**
   - Check server logs for timing
   - Consider caching (see `API-INTEGRATION.md`)

3. **Bundle Size**
   ```bash
   npm run build
   # Check dist/ folder size
   ```

## Deploying to Production

When ready to deploy:

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Deploy `dist/` folder** to hosting service:
   - Vercel (easiest)
   - Netlify
   - GitHub Pages
   - Traditional hosting

3. **Update API URLs** in `.env` for production

4. **Set up environment variables** on hosting service

See `README.md` for detailed deployment instructions.

## Learning Resources

### Understanding the Code
- React: [react.dev](https://react.dev)
- Express: [expressjs.com](https://expressjs.com)
- Vite: [vitejs.dev](https://vitejs.dev)

### Bible APIs
- Start with `API-INTEGRATION.md` in this project
- Check provider documentation

### Styling
- CSS Tutorial: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS)
- Our custom CSS in `src/App.css` is well-commented

## Next: Integration Guide

Ready to add real Bible data?

👉 **Read `API-INTEGRATION.md` for step-by-step API setup**

It covers:
- Choosing providers
- Getting API keys
- Implementing services
- Testing endpoints

## Questions?

1. Check `README.md` for full documentation
2. Review `API-INTEGRATION.md` for API-specific help
3. Look at component files - they're well-commented
4. Check browser console (F12) for error messages

---

**Congratulations on getting Verse Roots running! 🎉**

Now explore the codebase and customize it to your vision.
