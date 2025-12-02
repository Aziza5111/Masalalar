let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let sum = 0;

for (let i = c; i <= b; i += 0.25) {
  sum =
    sum + Math.pow(a, 2) * Math.cos(i) + Math.sin(i) / 2 + b * Math.pow(i, 2);
}

console.log(sum);
