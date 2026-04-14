function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

const sides = Number(prompt('Enter number of sides on the dice:'));

let html = '<ul>';
let result;

do {
  result = rollDice(sides);
  html += `<li>${result}</li>`;
} while (result !== sides);

html += '</ul>';

document.body.innerHTML = html;