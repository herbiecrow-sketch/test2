const TRIGGER = '25+';
const URL     = 'https://doodlecube.io';

const input = document.getElementById('userInput');
let triggered = false;

input.addEventListener('keyup', (e) => {
  if (triggered) return;
  if (e.key === 'Enter' && input.value === TRIGGER) {
    triggered = true;
    window.open(URL, 'doodlecube', 'width=900,height=650,resizable=yes,scrollbars=yes');
  }
});   
