function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

let html = '<ul>';
let result;

do {
  result = rollDice();
  html += `<li>${result}</li>`;
} while (result !== 6);

html += '</ul>';

document.body.innerHTML = html;