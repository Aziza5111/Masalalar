function calcS(x) {
  let sum = 0;
  for (let a = 1; a <= x; a++) {
    sum = sum + (a * x + 4) / Math.sqrt(a + Math.log(6));
  }
  return sum;
}

function calcP(x, y) {
  kop = 1;
  for (let a = 1; a <= y; a++) {
    kop = (kop * (a * x * x + 6)) / Math.sin(a * x);
  }
  return kop;
}

function calcSP(x, y, c, d) {
  let sum = 0;
  for (i = 1; i <= c; i++) {
    let kop = 1;
    for (j = 1; j <= d; j++) {
      kop = (kop * (j * i + y * x)) / Math.sqrt(j * x + y);
    }
    sum = sum + kop;
  }
  return sum;
}

console.log(calcS(1), calcP(2), calcSP(2, 2));
