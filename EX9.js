function even(arr) {
  const evenNumbers = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenNumbers.push(arr[i]);
    }
  }

  return evenNumbers;
}

const originalArray = [2, 7, 4, 9, 10, 12, 16, 18, 21,36,45,50];
const newArray = even(originalArray);

console.log('Original array:', originalArray);
console.log('Even numbers array:', newArray);