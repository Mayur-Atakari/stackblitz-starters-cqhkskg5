/**
 * Write your challenge solution here
 */

const red = document.getElementById('redButton');

const green = document.getElementById('greenButton');

const blue = document.getElementById('blueButton');

const purple = document.getElementById('purpleButton');

const reset = document.getElementById('resetButton');

const mainHeading = document.getElementById('mainHeading');

red.addEventListener('click', () => {
  mainHeading.style.color = 'red';
});

green.addEventListener('click', () => {
  mainHeading.style.color = 'green';
});

blue.addEventListener('click', () => {
  mainHeading.style.color = 'blue';
});

purple.addEventListener('click', () => {
  mainHeading.style.color = 'purple';
});

reset.addEventListener('click', () => {
  mainHeading.style.color = 'black';
});
