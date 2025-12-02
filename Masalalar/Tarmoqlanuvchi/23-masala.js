let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");
let d = +prompt("d ni kiriting");
let x = +prompt("x ni kiriting");

let y2 =
  (a * x * x + b * x + c) /
    (x * Math.pow(a, 3.0) + a * a + Math.pow(a, b - c)) +
  Math.cos(Math.abs((a * x + b) / (c * x + d + Math.pow(2.0, c))));

console.log(y2);
