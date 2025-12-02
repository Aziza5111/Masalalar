function calcS(x) {
  let sum = 0;
  for (let k = 1; k <= x; k++) {
    sum = sum + (k ** 2 + Math.sin(k) + 5) / (Math.pow(k ** 7 + 1), 1.0 / 5.0);
  }
  return sum;
}

function calcP(y) {
  kop = 1;
  for (let n = 1; n <= y; n++) {
    kop = kop * ((n + Math.sqrt(n)) / (n - Math.pow(n + 1), 1.0 / 5.0));
  }
  return kop;
}

function calcSP(a, b) {
  let sum = 0;
  for (k = 1; k <= a; k++) {
    let kop = 1;
    for (i = 1; i <= b; i++) {
      (i ** 2 + Math.pow(Math.pow(k, 2), 1 / i)) /
        ((Math.sin(i) + Math.cos(k)) * Math.pow(i, k));
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(1), calcSP(1, 1));
