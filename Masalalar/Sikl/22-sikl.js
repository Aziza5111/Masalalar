let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let sum = 0;

for (let i = 1; i <= 10; i += 3) {
  sum = sum + (a * i * i) / b + i / c;
}

console.log(sum);
