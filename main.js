const TRIGGER = '25+';
const URL     = 'https://doodlecube.io';

const input = document.getElementById('userInput');

input.addEventListener('keyup', (e) => {
  if (e.key === 'Enter') {
    alert('Value: [' + input.value + ']\nExpected: [' + TRIGGER + ']\nMatch: ' + (input.value === TRIGGER));
    if (input.value === TRIGGER) {
      window.open(URL, 'doodlecube', 'width=900,height=650,resizable=yes,scrollbars=yes');
    }
  }
});   
