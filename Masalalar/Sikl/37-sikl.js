function calcS(x) {
  let sum = 0;
  for (let n = 1; n <= x; n++) {
    sum = sum + 1 / (5 - 17 * n + n ** 3);
  }
  return sum;
}

function calcP(y) {
  kop = 1;
  for (let m = 1; m <= y; m++) {
    kop =
      (kop * (Math.pow(Math.abs(m - 5) + 1), 1.0 / 2.0)) /
      (m * m + 4 * m + Math.pow(-1, 3));
  }
  return kop;
}

function calcSP(c, d) {
  let sum = 0;
  for (i = 1; i <= c; i++) {
    let kop = 1;
    for (k = 1; k <= d; k++) {
      kop =
        kop *
        Math.pow(-1, i) *
        (Math.pow(Math.abs(Math.sin(k + Math.pow(Math.E, k), 1.0 / 7.0))) /
          (2 * Math.abs(4 * Math.pow(i, 3) - Math.pow(k, 4))));
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
