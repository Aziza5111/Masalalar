function calcS(x) {
  let sum = 0;
  for (let k = 1; k <= x; k++) {
    sum =
      sum + (Math.pow(-1, k) * (k + 1)) / (Math.pow(k, 3) + Math.pow(k, 2) + 1);
  }
  return sum;
}

function calcP(y) {
  kop = 1;
  for (let i = 1; i <= y; i++) {
    kop = (kop * (i ** 3 + Math.abs(i - 9))) / (Math.log(i) + 7 * i);
  }
  return kop;
}

function calcSP(c, d) {
  let sum = 0;
  for (n = 1; n <= c; n++) {
    let kop = 1;
    for (m = 1; m <= d; m++) {
      kop =
        kop *
        (Math.pow(-1, m) * (Math.log(m + 5) / Math.pow(m, n + 3) + n * m));
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
