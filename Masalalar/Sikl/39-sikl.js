function calcS(x) {
  let sum = 0;
  for (let k = 1; k <= x; k++) {
    sum = sum + (Math.pow(k, 3) + Math.pow(Math.pow(Math.E, k)));
  }
  return sum;
}

function calcP(x, y) {
  kop = 1;
  for (let a = 3; a <= y; a++) {
    kop = (kop * a * x) / Math.sqrt(a * a + x * x);
  }
  return kop;
}

function calcSP(x, y, c, d) {
  let sum = 0;
  for (i = 1; i <= c; i++) {
    let kop = 1;
    for (j = 1; j <= d; j++) {
      kop = (kop * (i * x + j * j)) / Math.sqrt(i * i + j * y);
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
