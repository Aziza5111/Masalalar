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
let k = +prompt("k ni kiriting");

let S = 0;

for (let i = 1; i <= n; i++) {
  S = S + (Math.pow(-1, i) * Math.pow(k, i)) / factorial(i);
}

console.log(S);
