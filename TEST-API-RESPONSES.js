// Test API Responses - Use this to understand data structure
// These are mock responses showing the format of each API endpoint

// ============================================================
// TEST 1: Verse Endpoint
// ============================================================
// GET http://localhost:5000/api/verse/John%203:16

const verseResponse = {
  reference: "John 3:16",
  text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
  translation: "NIV",
  originalLanguage: {
    language: "Greek",
    text: "Ἠγάπησεν γὰρ ὁ θεὸς τὸν κόσμον οὕτως",
    transliteration: "Ēgápēsen gàr ho theòs tòn kósmon hoútōs"
  },
  etymology: [
    {
      englishWord: "loved",
      strongsNumber: "G25",
      originalTerm: "ἀγαπάω",
      transliteration: "agapaō",
      literalMeaning: "to love, show affection",
      nuance: "divine love - unconditional, sacrificial",
      usageExamples: [
        "John 3:16 - God's love for the world",
        "1 John 4:8 - God is love",
        "John 14:21 - Jesus loves those who obey"
      ],
      spiritualSignificance: "Represents God's perfect, self-giving love that transcends human understanding"
    },
    {
      englishWord: "world",
      strongsNumber: "G2889",
      originalTerm: "κόσμος",
      transliteration: "kosmos",
      literalMeaning: "order, arrangement, universe",
      nuance: "all of humanity, the world system of people",
      usageExamples: [
        "John 1:10 - The world did not recognize him",
        "John 16:33 - In this world you will have trouble"
      ],
      spiritualSignificance: "All people everywhere are included in God's love, regardless of background"
    }
  ],
  commentary: {
    historicalContext: "Spoken by Jesus to Nicodemus, a Pharisee, during nighttime conversation. Context of spiritual rebirth and eternal life.",
    mainTheme: "God's redemptive love for all humanity and the path to eternal life through belief in Christ",
    spiritualApplication: "This verse is foundational to Christian theology - God's love is not limited but freely offered to all people. Believers are called to accept this love through faith.",
    sources: [
      "Matthew Henry Commentary",
      "Charles Spurgeon's Treasury of David",
      "Albert Barnes' Notes on the Bible",
      "The NIV Bible Commentary"
    ]
  },
  metadata: {
    fetchedAt: "2024-01-26T12:00:00Z"
  }
};

// ============================================================
// TEST 2: Search Endpoint
// ============================================================
// GET http://localhost:5000/api/search?q=love

const searchResponse = {
  query: "love",
  results: [
    {
      reference: "John 3:16",
      text: "For God so loved the world...",
      translation: "NIV",
      book: "John",
      chapter: 3,
      verse: 16
    },
    {
      reference: "1 John 4:8",
      text: "Whoever does not love does not know God...",
      translation: "NIV",
      book: "1 John",
      chapter: 4,
      verse: 8
    },
    {
      reference: "1 Corinthians 13:4",
      text: "Love is patient, love is kind...",
      translation: "NIV",
      book: "1 Corinthians",
      chapter: 13,
      verse: 4
    }
  ],
  totalFound: 12458,
  pageSize: 3,
  page: 1
};

// ============================================================
// TEST 3: Etymology Endpoint
// ============================================================
// GET http://localhost:5000/api/etymology/G25

const etymologyResponse = {
  strongsNumber: "G25",
  englishWord: "love (verb)",
  originalTerm: "ἀγαπάω",
  transliteration: "agapaō",
  pronunciation: "ag-ah-PAH-oh",
  partOfSpeech: "verb",
  
  literalMeaning: "to love, to show affection or good will",
  
  etymology: {
    root: "ἀγάπη (agape)",
    meaning: "love, affection",
    derivation: "Unknown origin, possibly related to agapē (love/feast)"
  },
  
  nuance: "Represents a higher form of love - the divine, unconditional love that seeks no return",
  
  usageInScripture: [
    "John 3:16 - God's love for the world",
    "Matthew 5:44 - Love your enemies",
    "John 14:21 - If you love me, keep my commands",
    "1 John 4:7 - Love one another, for love comes from God",
    "Romans 5:8 - God demonstrates his own love for us"
  ],
  
  spiritualSignificance: "This word captures the essence of Christian love - not based on emotion or attraction, but on commitment and sacrifice. It's the love God has for us and the love we are called to show others.",
  
  comparisons: [
    {
      word: "φιλέω (phileō)",
      meaning: "brotherly love, affection",
      difference: "More emotional, based on friendship or familial bonds"
    },
    {
      word: "ἔρως (eros)",
      meaning: "romantic love, passion",
      difference: "Physical attraction and desire"
    },
    {
      word: "στοργή (storgē)",
      meaning: "family love, tenderness",
      difference: "Natural affection for family members"
    }
  ],
  
  relatedStrongs: [
    "G26 (agape - noun form)",
    "G25 (agapaō - verb)",
    "G5368 (phileō - to love as friend)"
  ],
  
  sources: [
    "Strong's Exhaustive Concordance",
    "Blue Letter Bible Lexicon",
    "Thayer's Greek Lexicon"
  ]
};

// ============================================================
// TEST 4: Commentary Endpoint
// ============================================================
// GET http://localhost:5000/api/commentary/John%203:16

const commentaryResponse = {
  reference: "John 3:16",
  
  historicalContext: {
    speaker: "Jesus",
    audience: "Nicodemus (Pharisee, member of Sanhedrin)",
    setting: "Night conversation in Jerusalem",
    timeperiod: "AD 27-28, during Jesus' early ministry",
    significance: "This verse comes in the context of teaching about spiritual rebirth and the kingdom of God"
  },
  
  mainTheme: "God's universal redemptive love and the path to eternal life through faith in Christ",
  
  structuralBreakdown: {
    part1: "For God so loved the world",
    meaning1: "God's love is demonstrative, directed to all of humanity",
    
    part2: "that he gave his one and only Son",
    meaning2: "The ultimate sacrifice - God's only Son is the means of salvation",
    
    part3: "that whoever believes in him shall not perish",
    meaning3: "Belief in Christ is the condition for salvation",
    
    part4: "but have eternal life",
    meaning4: "The outcome of faith - never-ending relationship with God"
  },
  
  spiritualApplication: "This verse is foundational to Christian faith and shows that salvation is not earned but offered freely through God's grace. It emphasizes that salvation is available to 'whoever' - regardless of background, race, or social status.",
  
  theologicalImportance: "Often called 'the Gospel in a verse' because it encapsulates the core of Christian theology: God's love, Christ's redemption, and salvation through faith.",
  
  practicalLesson: "Believers should understand and accept God's love for them personally, and extend similar love to others, knowing God's grace is universal.",
  
  relatedVerses: [
    "John 1:29 - The Lamb of God who takes away the sin of the world",
    "Romans 5:8 - God demonstrates his own love for us",
    "1 Peter 1:18-19 - Redemption through Christ's blood",
    "1 John 4:9-10 - God's love displayed in sending his Son"
  ],
  
  sources: [
    "Matthew Henry's Concise Commentary",
    "Charles Spurgeon - 'The Golden Nuggets'",
    "Albert Barnes' Notes on the Bible",
    "The Bible Knowledge Commentary",
    "Theological Dictionary of the New Testament"
  ],
  
  warnings: "This verse should not be misunderstood to suggest universalism (that all will be saved). It emphasizes that salvation is available to all, but requires belief and commitment."
};

// ============================================================
// TEST 5: Original Language Endpoint
// ============================================================
// GET http://localhost:5000/api/originallanguage/John%203:16

const originalLanguageResponse = {
  reference: "John 3:16",
  version: "Greek",
  
  fullVerseGreek: "Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον, ὥστε τὸν υἱὸν αὐτοῦ τὸν μονογενῆ ἔδωκεν, ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν μὴ ἀπόληται ἀλλ' ἔχῃ ζωὴν αἰώνιον.",
  
  wordByWordAnalysis: [
    {
      greek: "Οὕτως",
      transliteration: "Houtōs",
      strongsNumber: "G3779",
      meaning: "in this manner, thus, so",
      parsing: "Adverb"
    },
    {
      greek: "γὰρ",
      transliteration: "gar",
      strongsNumber: "G1063",
      meaning: "for, because",
      parsing: "Conjunction"
    },
    {
      greek: "ἠγάπησεν",
      transliteration: "ēgápēsen",
      strongsNumber: "G25",
      meaning: "loved",
      parsing: "Verb (aorist active 3rd singular)"
    },
    {
      greek: "ὁ",
      transliteration: "ho",
      strongsNumber: "G3588",
      meaning: "the (definite article)",
      parsing: "Article"
    },
    {
      greek: "θεὸς",
      transliteration: "theos",
      strongsNumber: "G2316",
      meaning: "God",
      parsing: "Noun"
    },
    {
      greek: "τὸν",
      transliteration: "ton",
      strongsNumber: "G3588",
      meaning: "the (definite article, accusative)",
      parsing: "Article"
    },
    {
      greek: "κόσμον",
      transliteration: "kosmon",
      strongsNumber: "G2889",
      meaning: "world, universe, humanity",
      parsing: "Noun (accusative singular)"
    }
    // ... continues for entire verse
  ],
  
  interlinearLayout: [
    {
      greek: "Οὕτως",
      transliteration: "Thus",
      english: "Thus"
    },
    {
      greek: "γὰρ",
      transliteration: "for",
      english: "for"
    },
    {
      greek: "ἠγάπησεν",
      transliteration: "loved",
      english: "loved"
    }
    // ... continues
  ],
  
  textVariants: {
    textus_receptus: "Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον...",
    byzantine_text: "Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον...",
    na28: "Οὕτως γὰρ ἠγάπησεν ὁ θεὸς τὸν κόσμον..."
  },
  
  grammarNotes: "The verb 'agapēsen' is in the aorist tense, indicating a completed past action. It's third person singular, with God as the subject.",
  
  transliterationSystem: "NASB (North American Standard Bible)",
  
  hebrewEquivalents: "N/A (This is New Testament Greek)",
  
  references: [
    "UBS Greek New Testament 5th Edition",
    "The Greek New Testament according to the Majority Text",
    "Bibleworks Greek Text"
  ]
};

// ============================================================
// HOW TO USE THESE TEST RESPONSES
// ============================================================

/*
1. Start your server:
   npm run server

2. In another terminal, test each endpoint:

   // Test Verse
   curl 'http://localhost:5000/api/verse/John%203:16?includeEtymology=true&includeCommentary=true'

   // Test Search
   curl 'http://localhost:5000/api/search?q=love'

   // Test Etymology
   curl 'http://localhost:5000/api/etymology/G25'

   // Test Commentary
   curl 'http://localhost:5000/api/commentary/John%203:16'

3. Compare the response with the mock responses above to ensure:
   - All required fields are present
   - Data structure matches
   - Content makes sense
   - No errors in console

4. When you integrate real APIs:
   - Replace the mock data in server.js with real API calls
   - Format responses to match this structure
   - Handle errors appropriately
   - Test each endpoint again

*/

// ============================================================
// CURL COMMANDS FOR QUICK TESTING
// ============================================================

/*
# Test verse endpoint
curl -X GET 'http://localhost:5000/api/verse/John%203:16' \
  -H 'Accept: application/json'

# Test verse with options
curl -X GET 'http://localhost:5000/api/verse/John%203:16?includeEtymology=true&includeCommentary=true' \
  -H 'Accept: application/json'

# Test search
curl -X GET 'http://localhost:5000/api/search?q=love' \
  -H 'Accept: application/json'

# Test etymology
curl -X GET 'http://localhost:5000/api/etymology/G25' \
  -H 'Accept: application/json'

# Test commentary
curl -X GET 'http://localhost:5000/api/commentary/John%203:16' \
  -H 'Accept: application/json'

# Test health check
curl -X GET 'http://localhost:5000/health' \
  -H 'Accept: application/json'

*/

export {
  verseResponse,
  searchResponse,
  etymologyResponse,
  commentaryResponse,
  originalLanguageResponse
};
