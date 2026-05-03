import { concatenation } from './concatenation.js';

const firstInput = document.querySelector<HTMLInputElement>('#firstInput');
const secondInput = document.querySelector<HTMLInputElement>('#secondInput');
const concatButton = document.querySelector<HTMLButtonElement>('#concatButton');
const result = document.querySelector<HTMLParagraphElement>('#result');

// This handler can be debugged in the browser using TypeScript source maps.
concatButton?.addEventListener('click', () => {
  if (!firstInput || !secondInput || !result) {
    return;
  }

  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  if (!firstValue || !secondValue) {
    result.textContent = 'Please enter both values.';
    return;
  }

  const concatenatedText = concatenation(firstValue, secondValue);

  result.textContent = concatenatedText;

  console.log('First value:', firstValue);
  console.log('Second value:', secondValue);
  console.log('Result:', concatenatedText);
});