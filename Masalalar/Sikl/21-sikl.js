let a = +prompt("a ni kiriting");
let b = +prompt("b ni kiriting");
let h = 2;

let sum = 0;

for (let i = 1; i <= 12; i += 2) {
  sum =
    sum +
    Math.pow(a, 2) +
    Math.pow(
      (b + Math.sin(i)) /
        (Math.pow(a, 3) + Math.pow(Math.cos(Math.pow(i, 3)), 2)),
      1.0 / 5.0
    );
}

console.log(sum);
