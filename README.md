# 🙏 VERSE ROOTS 📖

## A Cry from the Heart: Deep Scripture Study for the Hungry Soul

---

This is not just another Bible app.

This is a tool for **seekers**. For those who wake up in the middle of the night, mind burning with questions about God's Word. For warriors in prayer who refuse the shallow. For students of Scripture who want to **feel** the power behind every word.

**Verse Roots** is built on a simple truth: When God spoke, He spoke *precisely*. Every word matters. Every syllable carries weight. The Hebrew. The Greek. The Aramaic. They all sing with meaning that gets lost in translation.

We built this to help you dig deeper. To scratch the surface and find what's underneath. To ask hard questions and get real answers.

---

## What This Is

A **complete Bible study companion** that combines three things:

### 1. **Real Bible Text** 📖
Not locked behind paywalls or corporate gates. Public domain Scripture—the KJV, the Berean Study Bible, the Majority Text—*yours to explore freely*. Three translations. Three perspectives. Three windows into God's truth.

### 2. **AI-Powered Insight** 🤖
OpenAI's GPT-4 trained to understand Scripture like a scholar—warm, scholarly, unapologetic about faith. Ask it anything. Get thoughtful answers grounded in biblical truth, not cultural compromise.

### 3. **Etymology That Wakes You Up** 🔤
Stop glossing over words. Find out what **ἀγάπη** (*agapē*) really means. Understand why the writer chose a specific Hebrew word. Discover the spiritual force behind every translation choice.

---

## Features That Matter

✨ **Three Major Bible Translations**
- **KJV** - Traditional beauty, word-for-word precision
- **BSB** - Modern clarity for today's reader
- **MNTB** - Byzantine perspective, textual alternative

🔀 **Side-by-Side Comparison**
See how different traditions translate the same truth. Watch theological nuances emerge.

🤖 **Ask It Anything**
- "What does this verse mean in the original Greek?"
- "How should I apply this to my life today?"
- "Why did the translators choose that word?"

🔍 **Etymology Deep Dives**
Strong's numbers meet spiritual significance. Word roots become spiritual weapons.

📱 **Beautiful, Responsive Design**
Whether you're in a coffeehouse, on the road, or kneeling in your bedroom—this works seamlessly.

💾 **Works Offline**
God doesn't require WiFi. Key verses are always available.

---

## Getting Started

### What You Need
- Node.js 16+ (the foundation)
- An OpenAI API key (for the AI analysis—get one free from [OpenAI](https://openai.com/api))
- A hunger for Scripture

### Installation (It's Easy)

```bash
# Navigate to the project
git clone https://github.com/Joshbrooks237/verse-roots.git
cd verse-roots

# Install everything
npm install

# Create your .env file
cp .env.example .env

# Add your OpenAI key to .env:
# OPENAI_API_KEY=your_key_here
```

### Running It

```bash
# Terminal 1: Backend server
npm run server

# Terminal 2: Frontend
npm run dev

# Open browser
# http://localhost:3000
```

That's it. You're in.

---

## How to Use It

### 1. Search a Verse
Type `John 3:16` or any reference. Hit search.

### 2. Choose Your Translation
KJV for tradition. BSB for clarity. MNTB for alternative perspective.

### 3. Analyze with AI
Click the `🤖 AI Analysis` tab. Ask questions. Get answers grounded in Scripture.

### 4. Compare Translations
Click `+ Compare Translations`. See all three side-by-side. Watch truth refract through different lenses.

### 5. Go Deeper
Explore etymology. Check cross-references. Let the Holy Spirit speak through the data.

---

## The Three Translations Explained

### KJV - King James Version (1611)
*The traditional road. Word-for-word precision.*

**When to use:**
- Memorization (familiar to many)
- Formal study
- Traditional settings
- When beauty of language matters

**Example:** "For God so loved the world, that he gave his only begotten Son..."

The formality. The weight. The *thou* and *thee*. This is Scripture that demands respect.

---

### BSB - Berean Study Bible
*The modern scholar's path. Clear and detailed.*

**When to use:**
- Deep study
- Academic research
- Understanding original intent
- When clarity meets scholarship

**Example:** "For God so loved the world that He gave His one and only Son..."

Modern English. Scholarly precision. The notes that help you understand *why* the translator chose each word.

---

### MNTB - Majority Text Bible
*The alternative way. Byzantine tradition.*

**When to use:**
- Textual criticism
- Understanding manuscript traditions
- Comparing perspectives
- When you want the "other side"

**Example:** "For God so loved the world, that he gave his only begotten Son..."

Different Greek manuscripts. Different perspective. Valid. Scholarly. Important for thorough study.

---

## The Technology Behind the Fire

### Frontend
**React** - Components that move fast and think smart
**Vite** - Bundler that doesn't waste your time
**CSS3** - Styling that respects Scripture with beauty

### Backend
**Express.js** - Simple. Powerful. Gets out of your way.
**OpenAI** - GPT-4 trained to understand Scripture
**Bible APIs** - Public domain text, always free

### Architecture
Built to expand. Add new APIs. New translations. New features. The structure grows with your vision.

---

## API Endpoints (For Developers)

```bash
# Get a verse
GET /api/verse/John%203:16?translation=KJV

# Analyze with AI
POST /api/analyze-verse
{
  "reference": "John 3:16",
  "text": "For God so loved the world...",
  "originalLanguage": "Greek"
}

# Ask a question
POST /api/ask-question
{
  "reference": "John 3:16",
  "text": "For God so loved the world...",
  "question": "What does this mean in context?"
}

# Search
GET /api/search?q=love
```

Full API docs in `API-INTEGRATION.md`.

---

## Documentation

Start here based on your need:

📖 **New Here?**
→ Read `START-HERE.md`

⚡ **Want It Running Fast?**
→ Read `QUICKSTART.md`

🤖 **AI Features?**
→ Read `OPENAI-INTEGRATION.md`

📚 **Bible Data?**
→ Read `BIBLE-INTEGRATION.md`

🔀 **Translations?**
→ Read `TRANSLATIONS-GUIDE.md`

🏗️ **Architecture?**
→ Read `DEVELOPMENT.md`

---

## Philosophy

This tool is built on conviction:

✊ **God's Word is not locked away**
Public domain Scripture. Free APIs. No paywalls. God's truth belongs to everyone.

✊ **Translation matters**
Every word choice carries theology. Compare. Analyze. Understand why translators chose what they chose.

✊ **AI can serve Scripture**
When trained with respect for the Bible, AI becomes a tool for deeper understanding—not replacement for the Spirit, but aid to study.

✊ **Etymology is spiritual**
The original languages weren't accidents. Hebrew and Greek were chosen by God. The roots matter. The nuances matter. You need to see them.

✊ **Beauty and function aren't enemies**
Study should be beautiful. The interface reflects the glory of what we're studying.

---

## What's Next?

Phase 1: ✅ COMPLETE
- Real Bible text
- Three translations
- AI analysis
- Beautiful UI

Phase 2: COMING
- Etymology APIs (Strong's)
- Commentary integrations
- Original language interlinears
- Textual notes and variants

Phase 3: FUTURE
- User accounts (save your studies)
- Study plans and guides
- Community features (share insights)
- Mobile apps (iOS/Android)

---

## Contributing

This is open source. If you want to build on it:

1. **Fork the repo**
2. **Create a feature branch**
3. **Keep the philosophy**—beauty, accuracy, and accessibility
4. **Submit a pull request**

We'll review it. We'll discuss it. We'll make it better together.

---

## Requirements

- **Node.js** 16+
- **npm** or **yarn**
- **OpenAI API key** (free tier available)
- **A Bible** (the physical kind or digital)
- **A willing heart**

---

## Troubleshooting

### "Verse not found"
Check your format: `John 3:16` not `John3:16`

### "API timeout"
Internet connection issue or API overload. Refresh.

### "OpenAI not working"
Check your API key in `.env`. Verify account has credits.

### "Still stuck?"
Check the server logs (Terminal 1) and browser console (F12).

---

## License

MIT. Use it. Build on it. Share it. Keep the Spirit of God free.

---

## The Real Thing

This project exists because **we believe Scripture matters**.

Not as decoration. Not as cultural reference. As **living, breathing, transformative truth**.

Every function. Every line of CSS. Every API call. Built to serve one purpose: **Help people encounter God's Word more deeply.**

If this tool helps you understand one verse better, one Hebrew word deeper, one truth more clearly—then it's done its job.

Study well. Think hard. Listen to the Spirit.

---

## Resources

**Bible Study:**
- [Blue Letter Bible](https://www.blueletterbible.org)
- [Bible.com](https://www.bible.com)
- [Logos Bible Software](https://www.logos.com)

**Original Languages:**
- [Strong's Concordance](https://www.blueletterbible.org/search/help)
- [Greek Lexicon](https://www.biblestudytools.com/lexicons/greek)
- [Hebrew Lexicon](https://www.biblestudytools.com/lexicons/hebrew)

**Development:**
- [React Docs](https://react.dev)
- [Express Docs](https://expressjs.com)
- [OpenAI API](https://openai.com/api)

---

## Final Word

*"All Scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness." — 2 Timothy 3:16*

Build this. Use this. Share this.

Let the Word go forth.

---

**Built with ❤️ and 🙏 for those who hunger for God's truth.**

*Not the polished truth. Not the safe truth. The raw, revolutionary, life-changing truth.*

Go deeper. 📖✨
