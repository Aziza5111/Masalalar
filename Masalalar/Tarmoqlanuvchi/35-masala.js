let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let c = +prompt("c ni kiriting");

if (c <= b && b <= a) {
  console.log(a * 2, b * 2, c * 2);
} else {
  console.log(Math.abs(a), Math.abs(b), Math.abs(c));
}
