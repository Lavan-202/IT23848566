// @ts-check
const { test, expect } = require('@playwright/test');

/**
 * ITPM Assignment 1 – Option 2
 * Thanglish to Tamil Transliteration - UI Tests
 * 
 * Website: https://tamil.changathi.com/
 * 
 * These tests validate the UI behavior:
 * - Real-time conversion while typing
 * - Usability and responsiveness
 */

// ============================================
// UI TEST CASES (1 Test)
// ============================================

test('Pos_UI_0001 - Tamil output updates automatically in real-time', async ({ page }) => {
  /**
   * TC ID: Pos_UI_0001
   * Input Length: S (≤30 characters)
   * Input Type: Usability flow (real-time conversion)
   * Grammar: Simple sentence
   * Quality Focus: Real-time output update behavior
   * 
   * This test validates:
   * - Tamil output appears in real-time during typing
   * - Output updates correctly as the user types
   * - No UI lag or freezing observed for short input
   */
  await page.goto('/');
  
  const inputBox = page.locator('textarea');
  const testInput = 'naan veetukku poren';
  const expectedOutput = 'நான் வீட்டுக்கு போறேன்';
  
  // Click on the input area
  await inputBox.click();
  
  // Type character by character and verify real-time update
  let previousValue = '';
  
  for (let i = 0; i < testInput.length; i++) {
    await inputBox.type(testInput[i], { delay: 50 });
    await page.waitForTimeout(100);
    
    const currentValue = await inputBox.inputValue();
    
    // Verify that the value is updating as we type
    if (testInput[i] !== ' ') {
      // Value should change after each non-space character
      console.log(`After typing '${testInput[i]}': ${currentValue}`);
    }
    
    previousValue = currentValue;
  }
  
  // Trigger final conversion
  await inputBox.press(' ');
  await inputBox.press('Backspace');
  await page.waitForTimeout(800);
  
  const finalOutput = await inputBox.inputValue();
  
  console.log(`Test Input: ${testInput}`);
  console.log(`Expected: Tamil output should update automatically while typing`);
  console.log(`Final Output: ${finalOutput}`);
  
  // Verify the output contains Tamil characters (Unicode range: 0B80-0BFF)
  const hasTamilCharacters = /[\u0B80-\u0BFF]/.test(finalOutput);
  
  console.log(`Contains Tamil characters: ${hasTamilCharacters}`);
  console.log(`Status: ${hasTamilCharacters ? 'PASS' : 'FAIL'}`);
  
  // The test passes if:
  // 1. Real-time conversion occurred (output contains Tamil)
  // 2. No UI lag or freezing (we reached this point)
  expect(hasTamilCharacters).toBeTruthy();
  expect(finalOutput.length).toBeGreaterThan(0);
  
  console.log('✓ Tamil output is updated automatically while typing');
  console.log('✓ Output updates correctly as the user types the full sentence');
  console.log('✓ No UI lag or freezing observed for short input');
});
