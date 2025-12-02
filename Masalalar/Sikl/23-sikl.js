let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let sum = 0;

for (let i = 5; i <= 10; i += 0.5) {
  sum =
    sum +
    (Math.pow(a, 2) + b * i + Math.pow(i, c)) /
      (Math.pow(a, 2) + Math.pow(b, 2) + Math.pow(i, 2));
}

console.log(sum);
