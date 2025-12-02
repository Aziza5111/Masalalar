// let m = +prompt("a ni kiriting");

// let sum = 0;

// for (let m = 1; m <= a; m += 1) {
//   sum = sum + (3 * Math.pow(m, 3) + 4 * m + 5) / (Math.pow(m, 3) + Math.log(m));
// }

// console.log(sum);

// let k = +prompt("k ni kiriting");

// let kop = 1;
// for (k = 1; k <= 1; k++) {
//   kop = kop * (k / (Math.pow(k, 3) + 7 * k + 5));
// }

// console.log(kop);

// let c = +prompt("c ni kiriting");
// let d = +prompt("d ni kiriting");
// let sum = 0;

// for (let i = 1; i <= c; i++) {
//   let kop = 1;
//   for (let m = 1; m <= d; m++) {
//     kop = (kop * (Math.log(i) + m ** i)) / m ** i;
//   }

//   sum = sum + kop;
// }

// console.log(sum);

function calcS(a) {
  let sum = 0;
  for (let m = 1; m <= a; m++) {
    sum = sum + (3 * m ** 3 + 4 * m + 5) / (m ** 3 + Math.log(m));
  }
  return Math.round((sum * 100) / 100);
}

function calcP(b) {
  kop = 1;
  for (let k = 1; k <= b; k++) {
    kop = kop * (k / (k ** 3 + 7 * k + 5));
  }
  return Math.round((sum * 100) / 100);
}

function calcSP(c, d) {
  let sum = 0;
  for (i = 1; i <= c; i++) {
    let kop = 1;
    for (m = 1; m <= d; m++) {
      kop = kop * ((Math.log(i) + m ** i) / m ** i);
    }
    sum = sum + kop;
  }
  return Math.round((sum * 100) / 100);
}

console.log(calcS(2), calcP(1), calcSP(2, 2));
