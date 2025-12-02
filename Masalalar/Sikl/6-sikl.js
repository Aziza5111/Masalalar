let n = +prompt("n ni kiriting");
let x = +prompt("x ni kiriting");

let i = 1;
let S = 0;

while (i <= n) {
  S = S + Math.pow(-1, i - 1) * (1 / i) * Math.sin(n * i);

  i = i + 1;
}

console.log(S);
