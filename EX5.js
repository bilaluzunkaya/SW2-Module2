const numbers = [];

while (true) {
  const num = Number(prompt('Enter a number:'));

  if (numbers.includes(num)) {
    alert('The number has already been given. Program stops.');
    break;
  }

  numbers.push(num);
}

numbers.sort((a, b) => a - b);

console.log('Numbers in ascending order:');
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}