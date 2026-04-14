function concat(arr) {
  let result = '';

  for (let i = 0; i < arr.length; i++) {
    result += arr[i];
  }

  return result;
}

const names = ['bİLAL', 'DeeDAA', 'Joy', 'MarKOPOLO'];
const combined = concat(names);

document.body.innerHTML = `<p>${combined}</p>`;