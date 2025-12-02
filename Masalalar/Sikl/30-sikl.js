let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let sum = 0;

for (let i = -Math.PI; i <= Math.PI; i += Math.PI / 10.0) {
  sum =
    sum +
    (Math.log(Math.pow(a, 2 * Math.sin(i))) + Math.pow(Math.E, 2 * i)) /
      (Math.atan(i) + b) +
    c;
}

console.log(sum);
