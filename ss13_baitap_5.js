let arr = [];
for (let i = 0; i < 10; i++) {
  let randomNumber = Math.floor(Math.random() * 100);
  arr.push(randomNumber);
}

let sumOdd = 0;
let sumEven = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    sumEven += arr[i];
  } else {
    sumOdd += arr[i];
  }
}

alert("Mảng: " + arr.join(", "));
alert("Tổng các số chẵn: " + sumEven);
alert("Tổng các số lẻ: " + sumOdd);