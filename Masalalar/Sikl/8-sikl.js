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

let n = +prompt("n ni kiriting");
let x = +prompt("x ni kiriting");

let sum = 0;

for (let i = 1; i <= n; i++) {
  sum = sum + Math.pow(x, i) / factorial(i);
}

console.log(sum);
