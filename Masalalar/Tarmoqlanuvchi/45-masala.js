let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

let D = b * b - 4 * a * c;

if (D > 0) {
  let x1 = (-b - Math.sqrt(D)) / (2 * a);
  let x2 = (-b + Math.sqrt(D)) / (2 * a);

  console.log(x1, x2);
} else {
  console.log("No");
}
