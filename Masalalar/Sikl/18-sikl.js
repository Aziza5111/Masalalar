let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");
let h = 2;

let sum = 0;

for (let i = a; i <= b; i += 2) {
  sum =
    sum +
    (Math.pow(a, b) + Math.pow(b, i) + Math.pow(c, a)) /
      (Math.pow(2, i * i) + Math.pow(3, a * i));
}

console.log(sum);
