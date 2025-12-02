let a = +prompt("a ni kiriting");
let h = Math.PI / 10;

let sum = 0;

for (let i = -Math.PI / 2; i <= Math.PI; i += Math.PI / 10) {
  sum =
    sum +
    2 * Math.pow(Math.pow(a, Math.sin(2 * i)), 1.0 / 3.0) +
    Math.pow(i, 2) * Math.cos(a * i);
}

console.log(sum);
