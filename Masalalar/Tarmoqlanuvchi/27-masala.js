let x = +prompt("x ni kiriting");

let AA =
  Math.sqrt(
    (2.0 * Math.tan(x + 2) - Math.cos(x + Math.pow(2, x))) /
      (1.0 + Math.cos(x + 2.0) * Math.cos(x + 2.0))
  ) +
  Math.sin(x * x) / (x * x + 3.0);

console.log(Math.round(AA * 100) / 100);
