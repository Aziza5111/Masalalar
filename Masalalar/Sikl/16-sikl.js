let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");
let h = 3;

let sum = 0;

for (let i = a; i <= c; i += 3) {
  sum =
    sum +
    Math.pow((a * i + b) / (b * b + Math.pow(Math.cos(i), 2)), 1.0 / 3.0) -
    Math.sin(i * i) / (a * b);
}

console.log(Math.round(sum * 100) / 100);
