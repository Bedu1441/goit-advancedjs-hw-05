import { concatenation } from './concatenation.js';

const firstInput = document.querySelector<HTMLInputElement>('#firstInput');
const secondInput = document.querySelector<HTMLInputElement>('#secondInput');
const concatButton = document.querySelector<HTMLButtonElement>('#concatButton');
const result = document.querySelector<HTMLParagraphElement>('#result');

concatButton?.addEventListener('click', () => {
  if (!firstInput || !secondInput || !result) {
    return;
  }

  const concatenatedText = concatenation(firstInput.value, secondInput.value);

  result.textContent = concatenatedText;

  console.log('First value:', firstInput.value);
  console.log('Second value:', secondInput.value);
  console.log('Result:', concatenatedText);
});