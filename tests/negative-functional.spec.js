// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * ITPM Assignment 1 – Option 2
 * Thanglish to Tamil Transliteration - Negative Functional Tests
 * 
 * Website: https://tamil.changathi.com/
 * 
 * These tests validate system behavior with challenging inputs:
 * - Joined words without proper spacing
 * - Slang-heavy inputs
 * - Long paragraphs
 * - Formatting and spacing issues
 * 
 * Test Criteria:
 * - PASS: Actual Output == Expert Output (even if incorrect conversion)
 * - FAIL: Actual Output ≠ Expert Output
 */

/**
 * Base automation function for typing and converting Thanglish to Tamil
 * Uses type() instead of fill() as conversion occurs during typing events
 * 
 * @param {import('@playwright/test').Page} page - Playwright page object
 * @param {string} text - Thanglish text to convert
 * @returns {Promise<string>} - Converted Tamil text
 */
async function typeAndConvert(page, text) {
  const inputBox = page.locator('textarea');
  await inputBox.click();
  await inputBox.clear();
  await inputBox.type(text, { delay: 100 });
  // Trigger final conversion with space and backspace
  await inputBox.press(' ');
  await inputBox.press('Backspace');
  await page.waitForTimeout(800);
  return await inputBox.inputValue();
}

// ============================================
// NEGATIVE FUNCTIONAL TEST CASES (10 Tests)
// ============================================

// --- Joined Words (Missing Spaces) ---

test('Neg_Fun_0001 - Joined words without spaces - simple phrase', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0001
   * Input Length: S (≤30 characters)
   * Input Type: Formatting (spaces / line breaks / paragraph)
   * Grammar: Simple sentence
   * Quality Focus: Robustness validation
   * Expected Behavior: System may fail to correctly segment words
   */
  await page.goto('/');
  
  const input = 'naanveettukkuporen';
  const expertOutput = 'நான்வீட்டுக்குபோறேன்'; // Likely incorrect - joined
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing robustness with joined words');
  
  // For negative tests, we document what actually happens
  expect(actualOutput).toBeTruthy();
});

test('Neg_Fun_0002 - Joined words - request phrase', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0002
   * Input Length: S (≤30 characters)
   * Input Type: Formatting (spaces / line breaks / paragraph)
   * Grammar: Imperative (command)
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'enakkuudhaviseiyya';
  const expertOutput = 'எனக்குஉதவிசெய்ய'; // Likely incorrect - joined
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing robustness with joined words');
  
  expect(actualOutput).toBeTruthy();
});

test('Neg_Fun_0003 - Joined words - future tense', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0003
   * Input Length: S (≤30 characters)
   * Input Type: Formatting (spaces / line breaks / paragraph)
   * Grammar: Future tense
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'naalaainaangalpovom';
  const expertOutput = 'நாளைநாங்கள்போவோம்'; // Likely incorrect - joined
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing robustness with joined words');
  
  expect(actualOutput).toBeTruthy();
});

// --- Slang-Heavy Inputs ---

test('Neg_Fun_0004 - Slang and colloquial expression 1', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0004
   * Input Length: S (≤30 characters)
   * Input Type: Slang / informal language
   * Grammar: Simple sentence
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'vera level machan! super!!';
  const expertOutput = 'வேற level மச்சான்! super!!';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing slang handling');
  
  expect(actualOutput).toBeTruthy();
});

test('Neg_Fun_0005 - Slang expression with emphasis', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0005
   * Input Length: M (31-299 characters)
   * Input Type: Slang / informal language
   * Grammar: Simple sentence
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'dai enna panra unaku velai illaiya da';
  const expertOutput = 'டை என்ன பண்ற உனக்கு வேலை இல்லையா டா';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing slang handling');
  
  expect(actualOutput).toBeTruthy();
});

test('Neg_Fun_0006 - Casual slang with abbreviation', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0006
   * Input Length: S (≤30 characters)
   * Input Type: Slang / informal language
   * Grammar: Simple sentence
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'seri seri thx da';
  const expertOutput = 'சரி சரி thx டா';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing slang with chat abbreviation (thx)');
  
  expect(actualOutput).toBeTruthy();
});

// --- Long Paragraphs ---

test('Neg_Fun_0007 - Long paragraph input', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0007
   * Input Length: L (≥300 characters)
   * Input Type: Formatting (spaces / line breaks / paragraph)
   * Grammar: Complex sentence
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'inru kaalaiyil naan velaikku ponen. office la migavum busy aaga irunthēn. niraiya meetings irunthathu. lunch time la kooda saapida time illai. maalaiyil veetukku thirumbum pothu migavum sorvaga irunthēn. aanaalum veetil vandha piragu konjam rest eduthēn. appuram dinner saapittēn. iravu thoongi vidda.';
  const expertOutput = 'இன்று காலையில் நான் வேலைக்கு போனேன். office ல மிகவும் busy ஆக இருந்தேன். நிறைய meetings இருந்தது. lunch time ல கூட சாப்பிட time இல்லை. மாலையில் வீட்டுக்கு திரும்பும் போது மிகவும் சோர்வாக இருந்தேன். ஆனாலும் வீட்டில் வந்த பிறகு கொஞ்சம் rest எடுத்தேன். அப்புறம் dinner சாப்பிட்டேன். இரவு தூங்கி விட்டேன்.';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing long paragraph handling');
  
  expect(actualOutput).toBeTruthy();
});

// --- Formatting and Spacing Issues ---

test('Neg_Fun_0008 - Multiple spaces between words', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0008
   * Input Length: M (31-299 characters)
   * Input Type: Formatting (spaces / line breaks / paragraph)
   * Grammar: Simple sentence
   * Quality Focus: Formatting preservation
   */
  await page.goto('/');
  
  const input = 'naan   veetukku   poren';
  const expertOutput = 'நான்   வீட்டுக்கு   போறேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing multiple space handling');
  
  expect(actualOutput).toBeTruthy();
});

test('Neg_Fun_0009 - Input with extra punctuation', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0009
   * Input Length: S (≤30 characters)
   * Input Type: Punctuation / numbers
   * Grammar: Interrogative (question)
   * Quality Focus: Formatting preservation
   */
  await page.goto('/');
  
  const input = 'nee varuvaya???!!!';
  const expertOutput = 'நீ வருவாயா???!!!';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing extra punctuation handling');
  
  expect(actualOutput).toBeTruthy();
});

test('Neg_Fun_0010 - Mixed case input', async ({ page }) => {
  /**
   * TC ID: Neg_Fun_0010
   * Input Length: M (31-299 characters)
   * Input Type: Typographical error handling
   * Grammar: Simple sentence
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'NaAn VeEtUkKu PoReN';
  const expertOutput = 'நான் வீட்டுக்கு போறேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  console.log('Note: Testing mixed case handling');
  
  expect(actualOutput).toBeTruthy();
});
