let n = +prompt("n ni kiriting");
let i = 1;
let S = 0;

while (i <= n) {
  S = S + (Math.pow(-1, i - 1) * Math.sin(Math.pow(i, i))) / Math.pow(2, i);

  i = i + 1;
}

console.log(S);
