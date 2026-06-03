function squareDigits(num) {
    return Number(
        num
            .toString()
            .split('')
            .map(digit => Number(digit) ** 2)
            .join('')
    );
}
console.log(squareDigits(9119));
console.log(squareDigits(765));

/* =================== */

function validatePIN(pin) {
  if (pin.length === 4 || pin.length === 6) {
    for (let i = 0; i < pin.length; i++) {
      if (pin[i] < '0' || pin[i] > '9') {
      }
    }
    return true; 
  }
  return false; 
}
console.log(validatePIN("1234"));
console.log(validatePIN("12345"));
console.log(validatePIN("123456"));
console.log(validatePIN("1234a"));

/* ==================== */

function findNextSquare(sq) {
  let root = Math.sqrt(sq);
  return Number.isInteger(root) ? Math.pow(root + 1, 2) : -1;
}

/* ======================================= */

function arrayDiff(a, b) {
  const bSet = new Set(b);
  return a.filter(item => !bSet.has(item));
}

/* ============================== */

function likes(names) {
  switch (names.length) {
    case 0: 
      return "no one likes this";
    case 1: 
      return `${names[0]} likes this`;
    case 2: 
      return `${names[0]} and ${names[1]} like this`;
    case 3: 
      return `${names[0]}, ${names[1]} and ${names[2]} like this`;
    default: 
      return `${names[0]}, ${names[1]} and ${names.length - 2} others like this`;
  }
}

/* =================================== */

function getSum(a, b) {
  return ((Math.abs(a - b) + 1) * (a + b)) / 2;
}

/* ============================================================== */

function nbYear(p0, percent, aug, p) {
    let years = 0;
    while (p0 < p) {
        p0 = Math.floor(p0 + p0 * (percent / 100) + aug);
        years++;
    }
    return years;
}

/* ============================= */

function findOdd(arr) {
  return arr.reduce((a, b) => a ^ b);
}
console.log(findOdd([7]));
console.log(findOdd([0, 1, 0, 1, 0])); 
console.log(findOdd([1, 2, 2, 3, 3, 3, 4, 3, 3, 3, 2, 2, 1])); 

/*========================= */

function productFib(prod) {
  let f0 = 0;
  let f1 = 1;
  while (f0 * f1 < prod) {
    let next = f0 + f1;
    f0 = f1;
    f1 = next;
  }
  return [f0, f1, f0 * f1 === prod];
}
console.log(productFib(714));
console.log(productFib(800));

/* ============================= */

function queueTime(customers, n) {
  const tills = new Array(n).fill(0);
  
  for (let time of customers) {
    const minIndex = tills.indexOf(Math.min(...tills));
    tills[minIndex] += time;
  }
  
  return Math.max(...tills, 0);
}
