let a = +prompt("a ni kiriting");
let x = +prompt("x ni kiriting");
let y = +prompt("y ni kiriting");

let TT =
  Math.sqrt(
    y * y +
      Math.pow(Math.E, x) +
      Math.sqrt(Math.pow(Math.E, x) + a / (x * x + 2)) +
      (Math.cos(x) * Math.cos(x)) / Math.sin(x * x)
  ) + Math.pow(Math.cos(x), 3);

console.log(Math.round(TT * 100) / 100);
