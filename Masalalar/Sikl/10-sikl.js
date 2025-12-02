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

let S = 0;

for (let i = 1; i <= n; i++) {
  S = S + (Math.pow(-1, i - 1) * Math.pow(x, 2 * i - 1)) / factorial(2 * i - 1);
}

console.log(S);
