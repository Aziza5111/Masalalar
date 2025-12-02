let x = +prompt("x ni kiriting");
let y = +prompt("y ni kiriting");
let z = +prompt("z ni kiriting");

let AF =
  Math.pow(2.0, -x) *
  Math.sqrt(x + Math.pow(Math.abs(y) + 2.0, 1.0 / 4.0)) *
  (Math.pow(Math.E(x - 1.0)) / Math.sin(z + 2.0) + 2.0, 1.0 / 3.0);

console.log(AF);
