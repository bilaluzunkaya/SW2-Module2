const participants = [];
const count = Number(prompt('Enter number of participants:'));

for (let i = 0; i < count; i++) {
  const name = prompt(`Enter name of participant ${i + 1}:`);
  participants.push(name);
}

participants.sort();

let html = '<ol>';
for (let i = 0; i < participants.length; i++) {
  html += `<li>${participants[i]}</li>`;
}
html += '</ol>';

document.body.innerHTML = html;