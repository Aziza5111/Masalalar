let n = +prompt("n ni kiriting");
let x = +prompt("x ni kiriting");

let S = 0;

for (let i = 1; i <= n; i++) {
  S = S + Math.pow(x, 2 * i - 1) / (2 * i - 1);
}

console.log(S);
