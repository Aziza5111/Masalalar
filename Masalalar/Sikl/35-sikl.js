function calcS(x) {
  let sum = 0;
  for (let i = 1; i <= x; i++) {
    sum = sum + (i ** 4 + i ** 2 + 3) / Math.sqrt(i + Math.pow(Math.E, i));
  }
  return sum;
}

function calcP(y) {
  kop = 1;
  for (let k = 1; k <= y; k++) {
    kop = kop * ((k + 1) / (k ** 3 + 5 * k));
  }
  return kop;
}

function calcSP(c, d) {
  let sum = 0;
  for (m = 1; m <= c; m++) {
    let kop = 1;
    for (n = 1; n <= d; n++) {
      kop = kop * Math.sqrt(Math.abs(m ** n - n ** m) / m ** n + n ** m);
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
