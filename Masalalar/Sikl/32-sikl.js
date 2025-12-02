function calcS(x) {
  let sum = 0;
  for (let a = 1; a <= x; a++) {
    sum = sum + (a ** 2 + 2 * a) / (a ** 3 + a * Math.pow(Math.cos(a), 2) + 1);
  }
  return sum;
}

function calcP(y) {
  let kop = 1;
  for (let i = 1; i <= y; i++) {
    kop = kop * ((i * i + 1) / (Math.pow(Math.pow(i, 3), 1 / i) + 2));
  }
  return kop;
}

function calcSP(a, b) {
  let sum = 0;
  for (i = 1; i <= a; i++) {
    let kop = 1;
    for (k = 1; k <= b; k++) {
      kop =
        kop *
        Math.log(
          (Math.pow(k, i) + Math.pow(k, 1 / i)) /
            (Math.pow(k, 3) + Math.pow(i, 1 / k))
        );
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
