function calcS(x) {
  let sum = 0;
  for (let a = 1; a <= x; a++) {
    sum = sum + (2 * a + Math.cos(a)) ** 2;
  }
  return sum;
}

function calcP(y) {
  kop = 1;
  for (let a = 1; a <= y; a++) {
    kop = (kop * (a + 6)) / Math.sqrt(a * a + 2);
  }
  return kop;
}

function calcSP(c, d) {
  let sum = 0;
  for (k = 1; k <= c; k++) {
    let kop = 1;
    for (y = 1; y <= d; y++) {
      kop = (kop * (k * k + y)) / Math.sqrt(k * k + y * y);
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
