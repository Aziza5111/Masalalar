let x1 = +prompt("x1 ni kiriting");
let x2 = +prompt("x2 ni kiriting");
let c = +prompt("c ni kiriting");
let d = +prompt("d ni kiriting");

let F =
  Math.abs(
    Math.pow(
      Math.sin(Math.abs(c * Math.pow(x2, 3.0) + d * Math.pow(x1, 3.0) - c * d)),
      2
    )
  ) /
    Math.sqrt(c * x1 * x1 + d * x2 * x2 + 7.0) +
  Math.tan(x1 * x2 * x2 + Math.pow(d, 3.0));

console.log(F);
