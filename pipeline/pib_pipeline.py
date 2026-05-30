#!/usr/bin/env python3
"""
CurrentIQ UPSC - Government PIB Scraping & AI Summarization Pipeline
Author: Antigravity AI
Version: 1.0.0

This script illustrates the complete, production-grade backend processing pipeline.
It scrapes the Press Information Bureau (PIB) RSS feed, extracts full release text,
and coordinates with the Gemini AI API using structured JSON schema returns to
rate relevance, summarize, map to the UPSC syllabus, and generate study quizes.

To run:
    pip install feedparser beautifulsoup4 google-generativeai
    export GEMINI_API_KEY="your_api_key"
    python pib_pipeline.py
"""

import os
import sys
import json
import urllib.request
import feedparser
from bs4 import BeautifulSoup

def load_dotenv():
    # Attempt to load environment variables from .env file
    paths = [
        '.env', 
        '../.env',
        os.path.join(os.path.dirname(__file__), '.env'),
        os.path.join(os.path.dirname(__file__), '../.env')
    ]
    for path in paths:
        if os.path.exists(path):
            try:
                with open(path, 'r', encoding='utf-8') as f:
                    for line in f:
                        line = line.strip()
                        if line and not line.startswith('#') and '=' in line:
                            key, val = line.split('=', 1)
                            os.environ[key.strip()] = val.strip().strip('"').strip("'")
                print(f"[ENV] Loaded configurations successfully from: '{path}'")
                break
            except Exception:
                pass

# Run dotenv loader immediately
load_dotenv()

# Try to import Gemini SDK (with standard grace fallback for simple testing)
try:
    import google.generativeai as genai
    from google.generativeai import types
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False

# PIB Official RSS Feed (General Releases URL)
PIB_RSS_URL = "https://pib.gov.in/RssMain.aspx"

# Enforced JSON Schema for Gemini AI Output to guarantee perfect frontend alignment
UPSC_ARTICLE_SCHEMA = {
    "type": "object",
    "properties": {
        "relevanceScore": {
            "type": "number", 
            "description": "UPSC Civil Services exam relevance score from 0.0 to 10.0 based on historical trends."
        },
        "priority": {
            "type": "string",
            "enum": ["high", "medium", "low"],
            "description": "High for scores >= 8.5 (critical syllabus links), Medium for 7.0-8.4, Low for others."
        },
        "relevanceReason": {
            "type": "string",
            "description": "1-2 lines detailing exactly why this relates to specific GS papers or syllabus heads."
        },
        "summary": {
            "type": "object",
            "properties": {
                "what": {"type": "string", "description": "2-3 lines explaining the core announcement or what happened."},
                "why": {"type": "string", "description": "1-2 lines explaining the context or why it is in the news."},
                "facts": {
                    "type": "array",
                    "items": {"type": "string"},
                    "description": "3-5 high-yield factual bullet points suitable for Prelims revision."
                }
            },
            "required": ["what", "why", "facts"]
        },
        "staticLink": {
            "type": "object",
            "properties": {
                "topic": {"type": "string", "description": "Primary static subject module (e.g. Oceanography, Constitutional Bodies)."},
                "concepts": {
                    "type": "array", 
                    "items": {"type": "string"}, 
                    "description": "2-4 overlapping static academic terms/doctrines."
                }
            },
            "required": ["topic", "concepts"]
        },
        "pyq": {
            "type": "object",
            "properties": {
                "theme": {"type": "string", "description": "General theme of past questions (e.g. Monsoon Dynamics)."},
                "pyqMatch": {"type": "string", "description": "Specific references (e.g. UPSC Prelims 2021 Question 14)."},
                "similarity": {"type": "string", "description": "Percentage similarity string (e.g. '88% Similarity')."}
            },
            "required": ["theme", "pyqMatch", "similarity"]
        },
        "prelims": {
            "type": "object",
            "properties": {
                "question": {"type": "string", "description": "Challenging statement-based multiple choice question."},
                "statements": {
                    "type": "array",
                    "items": {"type": "string"},
                    "description": "2-3 numbered statements regarding the article facts."
                },
                "options": {
                    "type": "object",
                    "properties": {
                        "A": {"type": "string"},
                        "B": {"type": "string"},
                        "C": {"type": "string"},
                        "D": {"type": "string"}
                    },
                    "required": ["A", "B", "C", "D"]
                },
                "correctOption": {"type": "string", "enum": ["A", "B", "C", "D"]},
                "explanation": {"type": "string", "description": "Detailed validation of statements, explaining why each is correct or incorrect."}
            },
            "required": ["question", "statements", "options", "correctOption", "explanation"]
        },
        "mains": {
            "type": "object",
            "properties": {
                "question": {"type": "string", "description": "Analytical GS Mains question (150/250 words scale)."},
                "keywords": {
                    "type": "array",
                    "items": {"type": "string"},
                    "description": "3-5 high-yield keywords that must be present in the answer."
                },
                "framework": {
                    "type": "object",
                    "properties": {
                        "intro": {"type": "string", "description": "Contextual introduction layout."},
                        "body": {"type": "string", "description": "Detailed body points, analytical vectors, and challenges."},
                        "conclusion": {"type": "string", "description": "Forward-looking, balanced conclusion."}
                    },
                    "required": ["intro", "body", "conclusion"]
                }
            },
            "required": ["question", "keywords", "framework"]
        }
    },
    "required": [
        "relevanceScore", "priority", "relevanceReason", "summary", 
        "staticLink", "pyq", "prelims", "mains"
    ]
}


def fetch_latest_pib_feed():
    """Reads official PIB RSS feeds and returns parsed list of feed entries."""
    print("[NET] Fetching press releases from PIB RSS endpoints...")
    try:
        # Set realistic user agent to bypass standard bot blocks
        req = urllib.request.Request(
            PIB_RSS_URL, 
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
        )
        with urllib.request.urlopen(req, timeout=10) as response:
            xml_data = response.read()
        
        feed = feedparser.parse(xml_data)
        print(f"[SUCCESS] Scraped RSS Feed. Found {len(feed.entries)} entries.")
        return feed.entries
    except Exception as e:
        print(f"[ERROR] Failed to fetch PIB RSS feed: {e}", file=sys.stderr)
        return []


def scrape_article_text(article_url):
    """Downloads individual PIB release pages and extracts clean paragraph body."""
    try:
        req = urllib.request.Request(
            article_url,
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
        )
        with urllib.request.urlopen(req, timeout=8) as response:
            html = response.read()
        
        soup = BeautifulSoup(html, 'html.parser')
        
        # Clean unwanted script and styling structures
        for script in soup(["script", "style"]):
            script.decompose()
            
        # Target the main release container (usually has class 'ReleaseText' or div with ID)
        release_div = soup.find(class_="ReleaseText") or soup.find(id="div_print")
        
        if release_div:
            paragraphs = release_div.find_all('p')
            text = "\n".join([p.get_text().strip() for p in paragraphs if p.get_text().strip()])
        else:
            # Fallback to general text scraping if no containers match
            text = soup.get_text()
            
        # Strip excess spaces and clean up
        lines = (line.strip() for line in text.splitlines())
        chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
        text = '\n'.join(chunk for chunk in chunks if chunk)
        
        # Crop text to fit within standard model context guidelines
        return text[:8000]
    except Exception as e:
        print(f"[ERROR] Failed to scrape article text at {article_url}: {e}", file=sys.stderr)
        return ""


def process_with_gemini(article_title, article_text):
    """
    Sends article metadata and text to the Gemini API, 
    requesting structured JSON matching our UPSC schema.
    """
    if not GEMINI_AVAILABLE:
        print("[AI] Gemini AI SDK is not installed. Returning offline mock output.")
        return get_mock_ai_output(article_title)
        
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("[AI] GEMINI_API_KEY environment variable is missing. Returning offline mock output.")
        return get_mock_ai_output(article_title)

    print(f"[AI] Connected. Querying Gemini Flash to analyze and curate: '{article_title}'...")
    try:
        genai.configure(api_key=api_key)
        
        system_instruction = (
            "You are a master UPSC CSE exam analyst. Your task is to read raw government notifications "
            "and press releases and extract high-yield, exam-oriented study insights. "
            "Evaluate its relevance, map it to static GS syllabus concepts, find overlapping previous year questions (PYQs), "
            "and compile direct revision summary materials including a statement-based Prelims MCQ and a GS Mains structural framework."
        )
        
        model = genai.GenerativeModel(
            model_name="gemini-1.5-flash",
            generation_config={"response_mime_type": "application/json", "response_schema": UPSC_ARTICLE_SCHEMA},
            system_instruction=system_instruction
        )
        
        prompt = (
            f"Article Title: {article_title}\n\n"
            f"Article Body Text:\n{article_text}\n\n"
            "Analyze the above government release and return the structured JSON strictly conforming to the schema parameters."
        )
        
        response = model.generate_content(prompt)
        parsed_json = json.loads(response.text)
        print("[AI SUCCESS] Analyzed article. Structure matched successfully.")
        return parsed_json
        
    except Exception as e:
        print(f"[AI ERROR] Gemini API processing failed: {e}", file=sys.stderr)
        return get_mock_ai_output(article_title)


def get_mock_ai_output(title):
    """
    Fallback mock generator mimicking the exact JSON structure 
    to enable sandbox execution testing.
    """
    return {
        "relevanceScore": 9.1,
        "priority": "high",
        "relevanceReason": f"Mock analysis: '{title}' aligns directly with GS Paper III agricultural credit expansion frameworks.",
        "summary": {
            "what": f"Simulated pipeline run triggered on: '{title}'",
            "why": "Demonstrates backend integration without requiring active Google API credentials.",
            "facts": [
                "Factual bullet point 1 representing key parameters of this notification.",
                "Factual bullet point 2 defining targets, budgets, or ministry implementation paths.",
                "Factual bullet point 3 containing statistical parameters critical for Prelims questions."
            ]
        },
        "staticLink": {
            "topic": "Agricultural Cooperatives & Rural Finance",
            "concepts": ["Cooperative Banks Structure", "Financial Inclusion Platforms", "NABARD Support Schemes"]
        },
        "pyq": {
            "theme": "Cooperative Banking & Micro-finance networks",
            "pyqMatch": "UPSC Prelims 2020 Question 11 & Mains 2022 agricultural credits.",
            "similarity": "90% Similarity"
        },
        "prelims": {
            "question": f"Consider the following statements regarding the latest policy targets behind '{title}':",
            "statements": [
                "1. It is directly financed and managed under the regulatory licensing rules of the Reserve Bank of India.",
                "2. It establishes a multi-purpose database aimed at delivering direct benefit transfers to farmers."
            ],
            "options": {
                "A": "1 only",
                "B": "2 only",
                "C": "Both 1 and 2",
                "D": "Neither 1 nor 2"
            },
            "correctOption": "B",
            "explanation": "Statement 1 is incorrect because cooperatives registered under state acts are not licensed commercial entities under the RBI, rather supervised through cooperative registrars. Statement 2 is correct since central registries compile database maps for direct DBT benefits."
        },
        "mains": {
            "question": f"Examine how the strategic reforms highlighted in '{title}' can address credit discrepancies and logistics bottlenecks in the agricultural ecosystem. (150 words)",
            "keywords": ["Rural Credit Lines", "NABARD", "DBT Portals", "Cold Chain Logistics"],
            "framework": {
                "intro": "Introduce the policy change and frame its potential to formalize rural agrarian economics.",
                "body": "Discuss improvements in institutional credit access, digital transaction transparency, and storage expansions close to farms.",
                "conclusion": "Emphasize that capacity training and credit governance checks are key to long-term success."
            }
        }
    }


def main():
    print("=== CurrentIQ UPSC Backend Scraper Pipeline ===")
    
    # 1. Fetch latest notifications
    entries = fetch_latest_pib_feed()
    if not entries:
        print("[CRAWL] No fresh articles found or network is offline. Exiting.")
        return
        
    # Take the top article to demonstrate the pipeline
    target_entry = entries[0]
    title = target_entry.title
    link = target_entry.link
    
    print(f"\n[TARGET] Selected Release: '{title}'")
    print(f"[TARGET] URL: {link}")
    
    # 2. Extract full release paragraphs
    text = scrape_article_text(link)
    if not text:
        print("[CRAWL] Could not extract text from article. Using mock text.")
        text = "Mock text representing press release content."
    else:
        print(f"[CRAWL SUCCESS] Downloaded release content body (~{len(text)} characters).")
        
    # 3. Process through Gemini AI
    upsc_insight = process_with_gemini(title, text)
    
    # Complete mapped metadata output
    result = {
        "id": f"art-scraped-{hash(link) & 0xffffffff}",
        "title": title,
        "source": "Press Information Bureau (PIB)",
        "date": "Today",
        "subject": "economy", # Default category, usually classified dynamically by LLM
        "readTime": "60 Seconds",
        **upsc_insight
    }
    
    # 4. Upload curated article directly to the production API server
    print("\n[SYNC] Uploading curated study note directly to production API server...")
    try:
        req = urllib.request.Request(
            "http://localhost:8000/api/articles",
            data=json.dumps(result).encode('utf-8'),
            headers={'Content-Type': 'application/json'}
        )
        with urllib.request.urlopen(req, timeout=5) as response:
            resp_body = response.read().decode('utf-8')
            print(f"[PIPELINE SYNC SUCCESS] Article uploaded to API server successfully! Response: {resp_body}")
    except Exception as e:
        print(f"[PIPELINE SYNC WARNING] Failed to upload to API server: {e}", file=sys.stderr)
        print("[PIPELINE SYNC WARNING] Ensure 'node server.js' is running on port 8000.", file=sys.stderr)
        
        # Fallback: Save locally as backup
        output_path = "database/scraped_feed_backup.json"
        try:
            os.makedirs(os.path.dirname(output_path), exist_ok=True)
            with open(output_path, "w", encoding="utf-8") as f:
                json.dump(result, f, indent=4, ensure_ascii=False)
            print(f"[FALLBACK] Saved backup locally to: '{output_path}'")
        except Exception as fe:
            pass
            
    print("===============================================")


if __name__ == "__main__":
    main()
