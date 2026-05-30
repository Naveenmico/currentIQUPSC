# 🚀 CurrentIQ UPSC - Current Affairs Intelligence Platform

**CurrentIQ UPSC** is a premium, full-stack, AI-curated intelligence platform designed specifically for UPSC Civil Services Examination (CSE) aspirants. The platform bridges the gap between raw government press releases and structured exam preparation by automatically scraping government portals (such as the Press Information Bureau - PIB), parsing them for high-yield exam relevance, and curating daily, monthly, and yearly current affairs study guides complete with GS Paper syllabus mapping, Prelims MCQs, and GS Mains answer frameworks.

This platform has been migrated from a client-side prototype to a production-ready **Model-View-Controller (MVC) Client-Server Architecture** utilizing a lightweight Express.js API backend and a persistent SQLite database.

---

## 🌟 Key Features

*   **📰 Live Government Scraper Control & Cron Terminal:**
    *   An interactive, simulated dashboard control terminal that triggers background crawlers to ingest live RSS feed data from PIB.
    *   Simulated hourly background cron integrations for automated, scheduled crawls that seamlessly import critical events into the SQLite database.
*   **🎯 Smart UPSC Relevance Scoring & Priority Filters:**
    *   All press notifications are assessed on a 1.0–10.0 scale based on historical UPSC syllabus trends.
    *   Instant priority indicators (High, Medium, Low) to help aspirants prioritize high-yield updates.
    *   Header priority counters remain clickable, allowing users to filter by specific importance levels across all timeframes.
*   **📚 Curated GS Syllabus Mapping & Subject Hubs:**
    *   Granular mapping to GS Paper syllabus blocks (e.g., Economy, Polity, Environment, Geography, International Relations, Agriculture).
    *   Direct links to static textbook concepts (e.g., T.N. Godavarman Case, e-Rupee, National Green Hydrogen Mission, Matsya 6000, UNCLOS guidelines).
    *   Active links to official government pages with hover highlights and external routing indicators (`target="_blank"` with standard FontAwesome icons).
*   **✍️ Interactive Prelims MCQ & Mains Practice Frameworks:**
    *   Interactive statement-based MCQ questions matching UPSC CSE Prelims patterns.
    *   Dynamic lockout/disabled options after solving to prevent multiple attempts, showing beautiful correctness highlights and detailed explanation boxes.
    *   Mains practice framework structures providing key vocabulary keywords, introduction vectors, body arguments, and forward-looking conclusions.
*   **🎴 3D Flippable Study Flashcards:**
    *   Highly interactive 3D revision card arena featuring responsive glassmorphism styles and smooth rotational animations to test memory retention.
*   **🖨️ Premium Exporter Centre:**
    *   Custom `@media print` stylesheets that generate pristine, beautifully typeset PDF revision sheets for bookmarked items, high-priority lists, or revision card decks.

---

## 🛠️ Technology Stack

1.  **Frontend Core:** Semantic HTML5 and modular Vanilla ES6 Javascript.
2.  **Styling & Design System:** Strictly structured Vanilla CSS utilizing elegant HSL variables, fluid Apple-style glassmorphism filters, responsive grid/flex systems, and smooth micro-animations.
3.  **Backend API Engine:** Node.js Express.js serving the static frontend files and exposing RESTful API pathways.
4.  **Database Storage Layer:** SQLite (`data/currentiq.db`) structured to handle persistent articles, bookmarks, and solved quiz records.
5.  **Scraping Pipeline:** Python 3 pipeline utilizing `feedparser`, `beautifulsoup4`, and the Google Gemini AI API (`google-generativeai`) to ingest raw press notifications and output curated JSON schemas directly to the server database.

---

## 📁 Repository Structure

```
/currentIQUPSC/
├── data/
│   └── currentiq.db        # Persistent SQLite database (automatically seeded on boot)
├── pipeline/
│   └── pib_pipeline.py     # Python scraper pipeline with direct Express database sync
├── tests/
│   └── e2e.spec.js         # Playwright E2E integration test suite
├── app.js                  # Frontend master application engine
├── index.html              # Main application dashboard layout
├── styles.css              # Theme CSS variables, animations, and layouts
├── server.js               # Production Express server & SQLite database controller
├── package.json            # NPM project configuration and dependencies
└── README.md               # Technical production manual
```

---

## 🚀 Setup & Execution Guide

### Prerequisites

*   Node.js (v18.0 or newer recommended; tested on v23.11.1)
*   NPM (v10.0 or newer)
*   Python 3 (only required for running the Python scraping pipeline locally)

### 1. Installation

Clone the repository and install the standard dependencies:

```bash
cd currentIQUPSC
npm install
```

### 2. Launching the Full-Stack Application

Start the production-ready API server:

```bash
npm start
```

The Express backend will start listening, initialize/seed the SQLite database, and host the client frontend on **`http://localhost:8000`**. Open this URL in any modern browser to begin studying.

### 3. Running the Scraper Pipeline (Optional)

Configure your Python environment and set your Gemini API credentials to enable active current affairs scraping:

```bash
# Install Python dependencies
pip install feedparser beautifulsoup4 google-generativeai

# Set your Gemini API Key
export GEMINI_API_KEY="your_api_key_here"

# Execute the scraper pipeline
python pipeline/pib_pipeline.py
```

*Note: If the server is running on port 8000, `pib_pipeline.py` will automatically upload the newly scraped, AI-curated study material straight to your persistent database!*

---

## 🧪 E2E Test Suite (Playwright)

A comprehensive Playwright integration test suite validates all interactive components, views, dark mode, MCQs, navigation, and persistent bookmarks.

### Running the Tests

To run the automated headless browser tests:

```bash
# Install Playwright browsers (first-time setup)
npx playwright install

# Run the test suite
npm test
```

All 12 E2E test cases will execute across multiple browsers, verifying a **100% green pass** full-stack run.

---

## ☁️ Production Cloud Deployment Guidelines

This platform is structured to be deployed easily to cloud host platforms:

### Render (Full-Stack Unified)

1.  Create a **Web Service** on Render pointing to your Git repository.
2.  Set the **Environment** to `Node`.
3.  Set the **Build Command** to `npm install`.
4.  Set the **Start Command** to `npm start`.
5.  Create a persistent **Disk mount** at `/data` pointing to `/home/naveend/project/pib/data` to ensure the SQLite file persists across server restarts.

### Vercel / Netlify (Stateless Static Deployment)

To host the client statically while pointing to a separate server backend:
1.  Change the base URLs in `app.js` fetches from relative pathing (`/api/...`) to your hosted backend API URL.
2.  Deploy the static folder (containing `index.html`, `styles.css`, `app.js`) to Vercel/Netlify.
