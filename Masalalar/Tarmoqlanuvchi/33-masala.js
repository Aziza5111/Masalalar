let x = +prompt("x ni kiriting");
let y = +prompt("y ni kiriting");
let z = +prompt("z ni kiriting");

let max = Math.max(x + y + z, x, y, z);
let min = Math.min(x + y / 2, x, y, z) * Math.min(x + y / 2, x, y, z);

console.log(max, min);
