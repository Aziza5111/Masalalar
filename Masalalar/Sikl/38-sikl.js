function calcS(x) {
  let sum = 0;
  for (let a = 1; a <= x; a++) {
    sum = sum + (4 * a + 6 * Math.log(a)) / (a * a + a);
  }
  return sum;
}

function calcP(y) {
  kop = 1;
  for (let a = 1; a <= y; a++) {
    kop =
      (kop * Math.abs(a - 6 * Math.cos(a))) /
      (a * a + Math.pow(a, Math.log(a)));
  }
  return kop;
}

function calcSP(c, d) {
  let sum = 0;
  for (k = 1; k <= c; k++) {
    let kop = 1;
    for (a = 1; a <= d; a++) {
      kop = (kop * (a * k + k)) / (k * k + a * a);
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
