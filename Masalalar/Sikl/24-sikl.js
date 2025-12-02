let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let sum = 0;

for (let i = -1; i <= 1; i += 0.25) {
  sum =
    sum +
    Math.pow(
      (Math.sin(a) * i + Math.pow(b, c)) / (b * b + Math.pow(Math.cos(i), 2)),
      1.0 / 3.0
    ) -
    Math.sin(i * i) / (a * b);
}

console.log(sum);
