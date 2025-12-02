let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let sum = 0;

for (let i = 1; i <= 20; i += 5) {
  sum = sum + (a * i * i + b * i + c) / (a * a + b * b + i * i);
}

console.log(sum);
