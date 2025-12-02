let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");
let x = +prompt("x ni kiriting");

let W1 =
  0.75 +
  (8.2 * x * x +
    Math.sqrt(Math.abs(Math.pow(x, 3.0) + 3.0 * x) + Math.cos(x - 2.0)) /
      (a / 4.0 + b / 3.0 + c / 2.0 + 1));

console.log(W1);
