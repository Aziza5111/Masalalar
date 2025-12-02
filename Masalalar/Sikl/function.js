// function sum(x, y) {
//   let s = x + y;
//   return s;
// }

// console.log(sum(5, 10));

// for (let i = 1; i <= 5; i++) {
//   console.log(i);
// }

function factorial(n) {
  if (n < 0) {
    return "Manfiy sonda factorial hisoblanmaydi.";
  }

  let K = 1;
  for (let i = 1; i <= n; i++) {
    K = K * i;
  }

  return K;
}

console.log(factorial(-6));
