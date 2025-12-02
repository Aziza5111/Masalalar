let a = +prompt("a ni kiriting");
let h = 0.5;

let sum = 0;

for (let i = 0; i <= 10; i += 0.5) {
  sum = sum + a * Math.cos(i) - Math.sin(Math.pow(i, 2));
}

console.log(sum);
