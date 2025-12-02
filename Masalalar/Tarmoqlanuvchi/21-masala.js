let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let T =
  Math.pow(a, 1.0 / 5.0) +
  Math.pow((b * (a + b)) / (2 * b + a * b), 1.0 / 4.0) * (a * a + b * b + 2);

console.log(Math.round(T * 100) / 100);
