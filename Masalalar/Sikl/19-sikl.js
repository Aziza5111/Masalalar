let a = +prompt("a ni kiriting");
let h = Math.PI / 19.0;

let sum = 0;

for (let i = -Math.PI / 2; i <= Math.PI; i += Math.PI / 19.0) {
  sum = sum + Math.pow(Math.pow(a, a), 1 / 3) + i * i * Math.cos(a * i);
}

console.log(sum);
