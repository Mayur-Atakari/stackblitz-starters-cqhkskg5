/**
 * Write your challenge solution here
 */
const bulb = document.getElementById('bulb');

const statusC = document.getElementById('status');

const toggleButton = document.getElementById('toggleButton');

let isOn = false;

toggleButton.addEventListener('click', function () {
  const curColor = bulb.style.backgroundColor;
  if (!isOn) {
    bulb.style.backgroundColor = 'yellow';
    document.body.style.background = 'black';
    document.body.style.color = 'white';
    statusC.innerText = 'Status: On';
    toggleButton.innerText = 'Turn Off';
    isOn = true;
  } else {
    bulb.style.backgroundColor = '#95a5a6';
    document.body.style.background = 'white';
    document.body.style.color = 'black';
    statusC.innerText = 'Status: off';
    toggleButton.innerText = 'Turn On';
    isOn = false;
  }
});
