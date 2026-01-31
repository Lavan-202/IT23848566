// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * ITPM Assignment 1 – Option 2
 * Thanglish to Tamil Transliteration - Positive Functional Tests
 * 
 * Website: https://tamil.changathi.com/
 * 
 * Test Criteria:
 * - PASS: Actual Output == Expert Output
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
// POSITIVE FUNCTIONAL TEST CASES (24 Tests)
// ============================================

// --- Simple Sentences ---

test('Pos_Fun_0001 - Convert a short daily greeting phrase', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0001
   * Input Length: S (≤30 characters)
   * Input Type: Greeting / request / response
   * Grammar: Interrogative (question)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'ungalukku eppadi irukkuthu?';
  const expertOutput = 'உங்களுக்கு எப்படி இருக்குது?';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0002 - Convert a simple statement about going home', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0002
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Simple sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naan veetukku poren';
  const expertOutput = 'நான் வீட்டுக்கு போறேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0003 - Convert a request for help', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0003
   * Input Length: S (≤30 characters)
   * Input Type: Greeting / request / response
   * Grammar: Interrogative (question)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'enakku udhavi seiyya mudiyuma?';
  const expertOutput = 'எனக்கு உதவி செய்ய முடியுமா?';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0004 - Convert a greeting with good morning', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0004
   * Input Length: S (≤30 characters)
   * Input Type: Greeting / request / response
   * Grammar: Simple sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'kaalaai vanakkam!';
  const expertOutput = 'காலை வணக்கம்!';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Compound Sentences ---

test('Pos_Fun_0005 - Convert a compound sentence with two ideas', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0005
   * Input Length: M (31-299 characters)
   * Input Type: Daily language usage
   * Grammar: Compound sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naan veetukku poren, aanaal mazhai peyyuthu athanaale ippo povathillai';
  const expertOutput = 'நான் வீட்டுக்கு போறேன், ஆனால் மழை பெய்யுது அதனாலே இப்போ போவதில்லை';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0006 - Convert compound sentence about eating and watching movie', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0006
   * Input Length: M (31-299 characters)
   * Input Type: Daily language usage
   * Grammar: Compound sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naangal saapida povom appuram padamum paarpom';
  const expertOutput = 'நாங்கள் சாப்பிட போவோம் அப்புறம் படமும் பார்ப்போம்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Complex Sentences ---

test('Pos_Fun_0007 - Convert complex sentence with condition', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0007
   * Input Length: M (31-299 characters)
   * Input Type: Daily language usage
   * Grammar: Complex sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'nee vanthaal naan kaathiruppēn';
  const expertOutput = 'நீ வந்தால் நான் காத்திருப்பேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0008 - Convert complex sentence with cause and effect', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0008
   * Input Length: M (31-299 characters)
   * Input Type: Daily language usage
   * Grammar: Complex sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'mazhai peythalum naangal poga vendiyathu';
  const expertOutput = 'மழை பெய்தாலும் நாங்கள் போக வேண்டியது';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Past Tense ---

test('Pos_Fun_0009 - Convert past tense sentence', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0009
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Past tense
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naan netru veetukku ponen';
  const expertOutput = 'நான் நேற்று வீட்டுக்கு போனேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0010 - Convert past tense about attending class', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0010
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Past tense
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naangal vakuppukku ponen';
  const expertOutput = 'நாங்கள் வகுப்புக்கு போனேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Present Tense ---

test('Pos_Fun_0011 - Convert present tense sentence', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0011
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Present tense
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naan ippo velai seikirēn';
  const expertOutput = 'நான் இப்போ வேலை செய்கிறேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0012 - Convert present tense about eating', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0012
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Present tense
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naangal saappidukirom';
  const expertOutput = 'நாங்கள் சாப்பிடுகிறோம்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Future Tense ---

test('Pos_Fun_0013 - Convert future tense sentence', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0013
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Future tense
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naan naalai varuvēn';
  const expertOutput = 'நான் நாளை வருவேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0014 - Convert future tense about going together', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0014
   * Input Length: M (31-299 characters)
   * Input Type: Daily language usage
   * Grammar: Future tense
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'naangal adutha varam veetukku povom';
  const expertOutput = 'நாங்கள் அடுத்த வாரம் வீட்டுக்கு போவோம்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Interrogative (Questions) ---

test('Pos_Fun_0015 - Convert a question about time', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0015
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Interrogative (question)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'nee eppothu varuvai?';
  const expertOutput = 'நீ எப்போது வருவாய்?';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0016 - Convert a question about functionality', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0016
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Interrogative (question)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'ithu sariyana velai seigirathu?';
  const expertOutput = 'இது சரியான வேலை செய்கிறது?';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Imperative (Commands) ---

test('Pos_Fun_0017 - Convert a command to come quickly', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0017
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Imperative (command)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'vegamaaga vaa';
  const expertOutput = 'வேகமாக வா';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0018 - Convert a command to give something', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0018
   * Input Length: S (≤30 characters)
   * Input Type: Greeting / request / response
   * Grammar: Imperative (command)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'athai enakku kudu';
  const expertOutput = 'அதை எனக்கு குடு';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Polite and Informal Usage ---

test('Pos_Fun_0019 - Convert polite request phrase', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0019
   * Input Length: M (31-299 characters)
   * Input Type: Greeting / request / response
   * Grammar: Simple sentence
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'thayavu seithu enakku oru sirithu udhavi seiyungal';
  const expertOutput = 'தயவு செய்து எனக்கு ஒரு சிறிது உதவி செய்யுங்கள்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0020 - Convert informal phrase', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0020
   * Input Length: S (≤30 characters)
   * Input Type: Daily language usage
   * Grammar: Imperative (command)
   * Quality Focus: Accuracy validation
   */
  await page.goto('/');
  
  const input = 'ey athai edu';
  const expertOutput = 'ஏய் அதை எடு';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Mixed English Words ---

test('Pos_Fun_0021 - Convert sentence with English technical terms', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0021
   * Input Length: M (31-299 characters)
   * Input Type: Mixed Thanglish + English
   * Grammar: Simple sentence
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'Zoom meeting link email aaga anuppungal';
  const expertOutput = 'Zoom meeting link email ஆக அனுப்புங்கள்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0022 - Convert sentence with WhatsApp reference', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0022
   * Input Length: M (31-299 characters)
   * Input Type: Mixed Thanglish + English
   * Grammar: Imperative (command)
   * Quality Focus: Robustness validation
   */
  await page.goto('/');
  
  const input = 'WhatsApp la message anuppu';
  const expertOutput = 'WhatsApp ல message அனுப்பு';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

// --- Numbers, Punctuation, and Dates ---

test('Pos_Fun_0023 - Convert sentence with numbers and time', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0023
   * Input Length: M (31-299 characters)
   * Input Type: Punctuation / numbers
   * Grammar: Simple sentence
   * Quality Focus: Formatting preservation
   */
  await page.goto('/');
  
  const input = 'naan 3pm kku varuvēn';
  const expertOutput = 'நான் 3pm க்கு வருவேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});

test('Pos_Fun_0024 - Convert sentence with date format', async ({ page }) => {
  /**
   * TC ID: Pos_Fun_0024
   * Input Length: M (31-299 characters)
   * Input Type: Punctuation / numbers
   * Grammar: Simple sentence
   * Quality Focus: Formatting preservation
   */
  await page.goto('/');
  
  const input = 'December 25 andru naan varuvēn';
  const expertOutput = 'December 25 அன்று நான் வருவேன்';
  
  const actualOutput = await typeAndConvert(page, input);
  
  console.log(`Input: ${input}`);
  console.log(`Expert Output: ${expertOutput}`);
  console.log(`Actual Output: ${actualOutput}`);
  console.log(`Status: ${actualOutput.trim() === expertOutput.trim() ? 'PASS' : 'FAIL'}`);
  
  expect(actualOutput.trim()).toBe(expertOutput.trim());
});
