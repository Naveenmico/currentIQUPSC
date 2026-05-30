/**
 * Playwright E2E Test Suite - CurrentIQ UPSC
 * Filename: tests/e2e.spec.js
 * 
 * This test suite automates the browser verification of all core interactive UPSC dashboards,
 * quiz modules, AI chats, flashcards, and navigation routers.
 * 
 * To run these tests:
 *   1. Install Playwright: npm install -D @playwright/test
 *   2. Run server: python3 -m http.server 8000
 *   3. Execute tests: npx playwright test
 */

const { test, expect } = require('@playwright/test');

const APP_URL = 'http://localhost:8000';

test.describe('CurrentIQ UPSC Platform - Complete Usecase Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    // Reset database to initial clean seed state before each test case
    await page.request.post(`${APP_URL}/api/test/reset`);
  });

  // Testcase 1: Initial Page Render and Dashboard Layout
  test('should boot successfully with dark mode default and active widgets', async ({ page }) => {
    await page.goto(APP_URL);

    // Verify page title
    await expect(page).toHaveTitle(/CurrentIQ UPSC/);

    // Verify dark mode HTML attribute is active
    const htmlElement = page.locator('html');
    await expect(htmlElement).toHaveAttribute('data-theme', 'dark');

    // Verify sidebar navigation panel exists
    const sidebar = page.locator('aside.app-sidebar');
    await expect(sidebar).toBeVisible();

    // Verify top header timer exists
    const countdown = page.locator('#countdown');
    await expect(countdown).toBeVisible();

    // Verify dashboard title is active (scoped to prevent strict mode violations)
    const title = page.locator('#view-dashboard .panel-title');
    await expect(title).toContainText('Aspirant Intelligence Console');
  });

  // Testcase 2: Sidebar Navigation Router
  test('should navigate between views seamlessly when clicking sidebar options', async ({ page }) => {
    await page.goto(APP_URL);

    // Click 'Daily Feed' in sidebar
    await page.click('li[data-target="feed"]');

    // Verify Daily Feed container is visible and active
    const feedView = page.locator('#view-feed');
    await expect(feedView).toHaveClass(/active/);

    // Click 'AI Assistant' in sidebar
    await page.click('li[data-target="assistant"]');

    // Verify AI Assistant view is active
    const assistantView = page.locator('#view-assistant');
    await expect(assistantView).toHaveClass(/active/);
  });

  // Testcase 3: Interactive MCQ Quiz statement validation
  test('should lock inputs and display explanations when solving MCQs', async ({ page }) => {
    await page.goto(APP_URL);

    // Navigate to Daily Feed
    await page.click('li[data-target="feed"]');

    // Switch timeframe filter to 'Yearly Compilations' to locate Green Hydrogen
    await page.click('button[data-timeframe="yearly"]');

    // Locate the Green Hydrogen Mission card in the main feed (scoped to prevent highlights duplicate violations)
    const hydrogenCard = page.locator('#main-articles-feed #card-art-1');
    await expect(hydrogenCard).toBeVisible();

    // Click the 'AI Questions' tab in the card
    await hydrogenCard.locator('button[data-tab="quiz"]').click();

    // Verify MCQ Simulator card is visible
    const mcqBox = hydrogenCard.locator('.mcq-simulator-card');
    await expect(mcqBox).toBeVisible();

    // Locate MCQ statement buttons and click Option A (which is correct)
    const optionABtn = mcqBox.locator('button[data-option="A"]');
    await optionABtn.click();

    // Verify Option A receives correct visual highlighting class
    await expect(optionABtn).toHaveClass(/correct/);

    // Verify other statement choices are locked/disabled
    const optionBBtn = mcqBox.locator('button[data-option="B"]');
    await expect(optionBBtn).toBeDisabled();

    // Verify detailed explanation panel slides open
    const explanation = mcqBox.locator('.mcq-explanation');
    await expect(explanation).toBeVisible();
    await expect(explanation).toContainText('Statements 1 and 2 are correct');
  });

  // Testcase 4: Header Priority Pill Click Navigation (Global filter check)
  test('should route to feed and bypass timeframe limits when clicking header priority pills', async ({ page }) => {
    await page.goto(APP_URL);

    // Click the green "High" priority stat pill in the top-right header
    await page.click('#pill-high-count');

    // Verify user is redirected to Daily Feed view
    const feedView = page.locator('#view-feed');
    await expect(feedView).toHaveClass(/active/);

    // Verify all active timeframe selection tabs are cleared/deselected
    const timeframeButtons = page.locator('.timeframe-btn');
    const count = await timeframeButtons.count();
    for (let i = 0; i < count; i++) {
      await expect(timeframeButtons.nth(i)).not.toHaveClass(/active/);
    }

    // Verify search input is set to filter by priority:high
    const searchInput = page.locator('#feed-search');
    await expect(searchInput).toHaveValue('priority:high');

    // Verify high relevance articles are listed in the feed (scoped to prevent duplicates)
    const hydrogenCard = page.locator('#main-articles-feed #card-art-1');
    await expect(hydrogenCard).toBeVisible();
  });

  // Testcase 5: Interactive 3D Flashcards arena
  test('should flip memory cards in 3D and increment indices correctly', async ({ page }) => {
    await page.goto(APP_URL);

    // Navigate to Revision Cards view
    await page.click('li[data-target="flashcards"]');

    // Verify initial flashcard prompt exists
    const prompt = page.locator('#flash-front-prompt');
    await expect(prompt).toContainText("What is the core target of India's National Green Hydrogen Mission");

    // Locate the 3D flippable card box and click to trigger rotation
    const cardBox = page.locator('#flashcard-box');
    await cardBox.click();

    // Assert flipped rotation state is active
    await expect(cardBox).toHaveClass(/flipped/);

    // Verify the back answer content is visible
    const answer = page.locator('#flash-back-answer');
    await expect(answer).toBeVisible();

    // Click "Got It! Next" button control
    await page.click('#btn-flash-gotit');

    // Verify flashcard flips back to front and updates to card 2 content
    await expect(cardBox).not.toHaveClass(/flipped/);
    const counter = page.locator('#flash-counter');
    await expect(counter).toContainText('Card 2 of 5');
  });

  // Testcase 6: Bookmarks Syncing and Local Storage Persistence
  test('should preserve bookmarked study materials across browser reloads', async ({ page }) => {
    await page.goto(APP_URL);

    // Navigate to feed and switch to Yearly
    await page.click('li[data-target="feed"]');
    await page.click('button[data-timeframe="yearly"]');

    // Bookmark the first article (Green Hydrogen) in the main feed
    const hydrogenCard = page.locator('#main-articles-feed #card-art-1');
    const starBtn = hydrogenCard.locator('button[data-action="bookmark"]');
    await starBtn.click();

    // Verify star badge receives active state class
    await expect(starBtn).toHaveClass(/active/);

    // Trigger simulated page reload to assert persistence
    await page.reload();

    // Navigate back to Bookmarked filter
    await page.click('li[data-target="feed"]');
    await page.click('span[data-subject="bookmarks"]');

    // Locate persisted card in the main feed
    const persistedCard = page.locator('#main-articles-feed #card-art-1');
    await expect(persistedCard).toBeVisible();
    
    const persistedStarBtn = persistedCard.locator('button[data-action="bookmark"]');
    await expect(persistedStarBtn).toHaveClass(/active/);
  });

});
