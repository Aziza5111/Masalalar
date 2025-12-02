let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");
let d = +prompt("d ni kiriting");
let h = 2;

let sum = 0;

for (let i = c; i <= d; i += 2) {
  sum =
    sum +
    Math.pow(
      Math.sin(a * i) + Math.pow(b, 2 * c) / (b * b + Math.pow(Math.cos(i), 2)),
      1.0 / 3.0
    ) -
    Math.sin(i * i) / (a * b);
}

console.log(sum);
