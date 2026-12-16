/**
 * Vedic Maths Course: 16 sutras over 17 days in three levels (Nikhilam takes two days).
 * 5 Core Sutras (days 1–6), 6 Intermediate Sutras (days 7–12), 5 Advanced Sutras (days 13–17).
 */
(function () {
  function ri(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[ri(0, arr.length - 1)];
  }
  function card(q, ans, hint) {
    return { q: q, ans: ans, hint: hint };
  }
  function step(label, val, desc) {
    return { label: label, val: val, desc: desc };
  }
  function ex(q, steps, ans) {
    return { q: q, steps: steps, ans: String(ans) };
  }
  // "+ 5" or "− 5" for a constant term that follows something else.
  function signed(n) {
    return n < 0 ? "− " + Math.abs(n) : "+ " + n;
  }
  // Coefficient in front of x: 1 → "", −1 → "−", 3 → "3".
  function coef(n) {
    if (n === 1) return "";
    if (n === -1) return "−";
    return n < 0 ? "−" + Math.abs(n) : String(n);
  }
  // "x + 3" / "x − 3" / "x"
  function xPlus(n) {
    return n === 0 ? "x" : "x " + signed(n);
  }
  function pad(n, width) {
    return String(Math.abs(n)).padStart(width, "0");
  }
  function pack(dayNum, spec) {
    const level = dayNum <= 6 ? 1 : (dayNum <= 12 ? 2 : 3);
    return {
      day: dayNum,
      month: level,
      courseId: "vedic",
      title: spec.title,
      subtitle: spec.sutra,
      sutra: spec.sutra,
      sutraMeaning: spec.meaning,
      hookTitle: spec.title,
      concept: spec.concept,
      goldenRule: spec.sutra + ": " + spec.meaning,
      visualSteps: spec.steps,
      examples: spec.examples,
      warmup: spec.warmup,
      planLine: spec.line,
      generateCard: function () { return spec.gen(); }
    };
  }

  /* ---------- Level 1 generators ---------- */

  function squareEnd5() {
    const t = ri(1, 12);
    const n = t * 10 + 5;
    return card(n + "² = ?", n * n,
      "Ekadhika of " + t + " is " + (t + 1) + ". " + t + " × " + (t + 1) + " = " + (t * (t + 1)) + ", then attach 25.");
  }
  function sameTensSum10() {
    const t = ri(1, 9);
    const u = ri(1, 9);
    const a = t * 10 + u;
    const b = t * 10 + (10 - u);
    return card(a + " × " + b + " = ?", a * b,
      "Same tens, units add to 10. Left: " + t + " × " + (t + 1) + " = " + (t * (t + 1)) + ". Right: " + u + " × " + (10 - u) + " = " + pad(u * (10 - u), 2) + ".");
  }
  function complement(base) {
    const width = String(base).length - 1;
    let x = ri(Math.pow(10, width - 1) + 1, base - 1);
    if (x % 10 === 0) x += 3;
    if (x >= base) x = base - 7;
    const digits = String(x).padStart(width, "0").split("").map(Number);
    const parts = digits.map(function (d, i) {
      return i === digits.length - 1 ? "10−" + d : "9−" + d;
    }).join(", ");
    return card(base + " − " + x + " = ?", base - x, "All from 9 and the last from 10: " + parts + ".");
  }
  function nikhilamMul() {
    const kind = ri(1, 4);
    let base, a, b;
    if (kind === 1) { base = 10; a = ri(11, 15); b = ri(11, 15); }
    else if (kind === 2) { base = 100; a = ri(88, 99); b = ri(88, 99); }
    else if (kind === 3) { base = 100; a = ri(101, 112); b = ri(101, 112); }
    else { base = 1000; a = ri(988, 999); b = ri(988, 999); }
    const da = a - base;
    const db = b - base;
    const left = a + db;
    const right = da * db;
    const width = String(base).length - 1;
    const rightText = right >= base ? right + " (carry " + Math.floor(right / base) + ")" : pad(right, width);
    return card(a + " × " + b + " = ?", a * b,
      "Gaps from " + base + ": " + da + " and " + db + ". Cross: " + a + " " + signed(db) + " = " + left + ". Gaps multiply: " + rightText + ".");
  }
  function ekanyunena() {
    const kind = ri(1, 4);
    if (kind === 4) {
      const hundreds = ri(2, 9);
      const n = ri(11, 99);
      return card((hundreds * 100) + " − " + n + " = ?", hundreds * 100 - n,
        "One less than " + hundreds + " is " + (hundreds - 1) + ". Complement of " + n + " from 100 is " + (100 - n) + ".");
    }
    const k = kind;
    const nines = Math.pow(10, k) - 1;
    const n = ri(k === 1 ? 2 : Math.pow(10, k - 1) + 1, nines);
    const left = n - 1;
    const right = nines - left;
    return card(n + " × " + nines + " = ?", n * nines,
      "Left: one less, " + n + " − 1 = " + left + ". Right: " + nines + " − " + left + " = " + pad(right, k) + ".");
  }
  function shunyamRatio() {
    const x0 = ri(3, 12);
    const pool = [];
    for (let i = 1; i < 2 * x0; i++) if (i !== x0) pool.push(i);
    const a = pick(pool);
    const b = pick(pool.filter(function (n) { return n !== a; }));
    const c = 2 * x0 - a;
    const d = 2 * x0 - b;
    const sum = 2 * x0;
    return card("(x − " + a + ")/(x − " + b + ") = (x − " + c + ")/(x − " + d + "). x = ?", x0,
      "Numerators add to 2x − " + sum + ". Denominators add to 2x − " + sum + ". Same sum, so 2x − " + sum + " = 0.");
  }
  function shunyamProduct() {
    const sets = [
      [[1, 12], [2, 6], [3, 4]],
      [[1, 18], [2, 9], [3, 6]],
      [[1, 20], [2, 10], [4, 5]],
      [[1, 24], [2, 12], [3, 8], [4, 6]],
      [[2, 15], [3, 10], [5, 6]],
      [[2, 18], [3, 12], [4, 9]]
    ];
    const set = pick(sets);
    const first = pick(set);
    const second = pick(set.filter(function (p) { return p !== first; }));
    return card("(x + " + first[0] + ")(x + " + first[1] + ") = (x + " + second[0] + ")(x + " + second[1] + "). x = ?", 0,
      first[0] + " × " + first[1] + " = " + second[0] + " × " + second[1] + ". The constants match, so x = 0.");
  }
  function minus(n) {
    return n < 0 ? "−" + Math.abs(n) : String(n);
  }

  function signedParen(n) {
    return n < 0 ? "(−" + Math.abs(n) + ")" : String(n);
  }

  function sankalana() {
    const a = ri(2, 9);
    let b = ri(1, 8);
    if (b >= a) b += 1;
    const x = ri(1, 12);
    let y = ri(1, 12);
    if (y === x) y = x === 12 ? 11 : x + 1;
    const p = a * x + b * y;
    const q = b * x + a * y;
    const askX = Math.random() < 0.6;
    const sum = (p + q) / (a + b);
    const diff = (p - q) / (a - b);
    return card(coef(a) + "x + " + coef(b) + "y = " + p + " and " + coef(b) + "x + " + coef(a) + "y = " + q + ". " + (askX ? "x" : "y") + " = ?", askX ? x : y,
      "Add: " + (a + b) + "(x + y) = " + (p + q) + ", so x + y = " + sum + ". Subtract: " + (a - b === 1 ? "x − y" : coef(a - b) + "(x − y)") + " = " + minus(p - q) +
        (a - b === 1 ? "" : ", so x − y = " + minus(diff)) + ". " +
        (askX ? "x = (" + sum + " + " + signedParen(diff) + ") ÷ 2 = " + x : "y = (" + sum + " − " + signedParen(diff) + ") ÷ 2 = " + y) + ".");
  }

  /* ---------- Level 2 generators ---------- */

  function urdhva2x2() {
    const a = ri(12, 89);
    const b = ri(12, 89);
    const a1 = Math.floor(a / 10), a0 = a % 10, b1 = Math.floor(b / 10), b0 = b % 10;
    const units = a0 * b0;
    const cross = a1 * b0 + a0 * b1;
    const tens = a1 * b1;
    return card(a + " × " + b + " = ?", a * b,
      "Vertical: " + a0 + "×" + b0 + " = " + units + ". Crosswise: " + a1 + "×" + b0 + " + " + a0 + "×" + b1 + " = " + cross + ". Vertical: " + a1 + "×" + b1 + " = " + tens + ". Carry right to left.");
  }
  function urdhva3x2() {
    const a = ri(112, 489);
    const b = ri(12, 39);
    const a2 = Math.floor(a / 100), a1 = Math.floor(a / 10) % 10, a0 = a % 10;
    const b1 = Math.floor(b / 10), b0 = b % 10;
    const c0 = a0 * b0;
    const c1 = a1 * b0 + a0 * b1;
    const c2 = a2 * b0 + a1 * b1;
    const c3 = a2 * b1;
    return card(a + " × " + b + " = ?", a * b,
      "Columns: " + c3 + " | " + c2 + " | " + c1 + " | " + c0 + ". Keep one digit in each column and carry to the left.");
  }
  function urdhvaPoly() {
    const a = ri(1, 5), b = ri(1, 9), c = ri(1, 5), d = ri(1, 9);
    const first = coef(a) + "x + " + b;
    const second = coef(c) + "x + " + d;
    return card("(" + first + ")(" + second + ") = " + coef(a * c) + "x² + ?x + " + (b * d), a * d + b * c,
      "Crosswise: " + a + "×" + d + " + " + b + "×" + c + " = " + (a * d + b * c) + ".");
  }
  function paravartyaLinear() {
    const x = ri(2, 12);
    const c = ri(1, 4);
    const a = c + ri(1, 5);
    const b = ri(1, 20);
    const d = (a - c) * x + b;
    return card(a + "x + " + b + " = " + coef(c) + "x + " + d + ". x = ?", x,
      "Transpose: " + a + "x − " + coef(c) + "x = " + d + " − " + b + ", so " + (a - c) + "x = " + (d - b) + ".");
  }
  function paravartyaProduct() {
    for (let tries = 0; tries < 300; tries++) {
      const a = ri(1, 9), b = ri(1, 9), c = ri(1, 9), d = ri(1, 9);
      const den = a + b - c - d;
      const num = c * d - a * b;
      if (den === 0 || num === 0 || num % den !== 0) continue;
      const x = num / den;
      if (Math.abs(x) > 15) continue;
      return card("(x + " + a + ")(x + " + b + ") = (x + " + c + ")(x + " + d + "). x = ?", x,
        "x² cancels. Transpose: (" + a + " + " + b + " − " + c + " − " + d + ")x = " + c + "×" + d + " − " + a + "×" + b + ", so " + den + "x = " + num + ".");
    }
    return paravartyaLinear();
  }
  function paravartyaDivide() {
    const t = ri(1, 3);
    const div = 10 + t;
    const minQ = Math.ceil(100 / div);
    const q = ri(Math.max(10, minQ), Math.floor(999 / div));
    const n = div * q;
    const d2 = Math.floor(n / 100), d1 = Math.floor(n / 10) % 10, d0 = n % 10;
    const q1 = d2;
    const q2 = d1 - t * q1;
    const r = d0 - t * q2;
    const raw = 10 * q1 + q2;
    let hint = "Flag digit −" + t + ". " + d2 + " | " + d1 + " − " + t + "×" + q1 + " = " + q2 + " | " + d0 + " − " + t + "×" + q2 + " = " + r + ". Quotient " + raw + ", remainder " + r + ".";
    if (r !== 0) hint += " Adjust the remainder by " + div + "s.";
    return card(n + " ÷ " + div + " = ?", q, hint);
  }
  function anurupye() {
    const x = ri(2, 12);
    const p = ri(2, 6);
    const k = pick([2, 3, 4]);
    const r = ri(1, 8);
    const s = r * k + ri(1, 5);
    if (Math.random() < 0.75) {
      return card(p + "x + " + r + "y = " + (p * x) + " and " + (k * p) + "x + " + s + "y = " + (k * p * x) + ". x = ?", x,
        "x coefficients " + p + " : " + (k * p) + " match the totals " + (p * x) + " : " + (k * p * x) + ". So y = 0 and " + p + "x = " + (p * x) + ".");
    }
    return card(p + "x + " + r + "y = " + (p * x) + " and " + (k * p) + "x + " + s + "y = " + (k * p * x) + ". y = ?", 0,
      "x coefficients and totals are both in the ratio 1 : " + k + ". The other unknown, y, is zero.");
  }
  function puranaQuadratic() {
    let r, s;
    do {
      r = ri(1, 9);
      s = ri(1, 12);
    } while (r === s || (s - r) % 2 !== 0);
    const b = s - r;
    const half = b / 2;
    const square = half * half + r * s;
    const root = (r + s) / 2;
    const bx = (b < 0 ? "− " : "+ ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x";
    return card("x² " + bx + " − " + (r * s) + " = 0. Positive root = ?", r,
      "Complete the square: (" + xPlus(half) + ")² = " + (r * s) + " + " + (half * half) + " = " + square + ". So " + xPlus(half) + " = ±" + root + ".");
  }
  function puranaCubic() {
    const k = ri(1, 4);
    const m = ri(1, 4);
    const a2 = 3 * k;
    const a1 = 3 * k * k - m * m;
    const a0 = k * k * k - m * m * k;
    const lhs = "x³ + " + a2 + "x² " + (a1 === 0 ? "" : signed(a1) + "x ") + (a0 === 0 ? "" : signed(a0) + " ") + "= 0";
    return card(lhs + ". Largest root = ?", m - k,
      "Complete the cube: (x + " + k + ")³ − " + (m * m) + "(x + " + k + ") = 0. So x + " + k + " is 0 or ±" + m + ".");
  }
  function chalana() {
    let p = ri(1, 11);
    let q = ri(2, 12);
    if (p === q) q = p + 1;
    if (p > q) { const t = p; p = q; q = t; }
    const S = p + q;
    const P = p * q;
    const larger = Math.random() < 0.5;
    return card("x² − " + S + "x + " + P + " = 0. " + (larger ? "Larger" : "Smaller") + " root = ?", larger ? q : p,
      "First differential: 2x − " + S + " = ±√(" + S + "² − 4×" + P + ") = ±" + (q - p) + ". So x = " + q + " or x = " + p + ".");
  }
  function yavadunamSquare100() {
    let d = ri(-9, 9);
    if (d === 0) d = 4;
    const n = 100 + d;
    return card(n + "² = ?", n * n,
      "Gap " + d + " from 100. Left: " + n + " " + signed(d) + " = " + (n + d) + ". Right: " + d + "² = " + pad(d * d, 2) + ".");
  }
  function yavadunamSquare50() {
    let d = ri(-9, 9);
    if (d === 0) d = 3;
    const n = 50 + d;
    return card(n + "² = ?", n * n,
      "Sub-base 50, gap " + d + ". Left: 25 " + signed(d) + " = " + (25 + d) + ". Right: " + d + "² = " + pad(d * d, 2) + ".");
  }
  function yavadunamSquare1000() {
    let d = ri(-12, 12);
    if (d === 0) d = 6;
    const n = 1000 + d;
    return card(n + "² = ?", n * n,
      "Gap " + d + " from 1000. Left: " + n + " " + signed(d) + " = " + (n + d) + ". Right: " + d + "² = " + pad(d * d, 3) + ".");
  }
  function yavadunamCube() {
    let d = ri(-5, 6);
    if (d === 0) d = 2;
    const n = 100 + d;
    const left = n + 2 * d;
    const mid = 3 * d * d;
    const right = d * d * d;
    return card(n + "³ = ?", n * n * n,
      "Gap " + d + ". Left: " + n + " + 2×(" + d + ") = " + left + ". Middle: 3×" + d + "² = " + pad(mid, 2) + ". Right: " + d + "³ = " + right + ". Carry or borrow between parts.");
  }

  /* ---------- Level 3 generators ---------- */

  function vyashti() {
    const count = pick([3, 4, 5]);
    const assumed = ri(3, 9) * 10;
    const shift = ri(-4, 6);
    const devs = [];
    let total = 0;
    for (let i = 0; i < count - 1; i++) {
      const dv = ri(-8, 8);
      devs.push(dv);
      total += dv;
    }
    const last = count * shift - total;
    devs.push(last);
    const values = devs.map(function (dv) { return assumed + dv; });
    if (Math.abs(last) > 18 || values.some(function (v) { return v < 1; })) return vyashti();
    const shown = devs.map(function (dv) { return dv >= 0 ? "+" + dv : "−" + Math.abs(dv); }).join(", ");
    return card("Average of " + values.join(", ") + " = ?", assumed + shift,
      "Assume " + assumed + ". Deviations " + shown + " total " + (count * shift) + ". " + (count * shift) + " ÷ " + count + " = " + shift + ".");
  }
  function shesanyankena() {
    const dens = [19, 29, 39, 49, 59, 69, 79, 89];
    const den = pick(dens);
    const num = ri(Math.ceil(den / 10), den - 1);
    const rems = [];
    const digits = [];
    let r = num;
    for (let i = 0; i < 3; i++) {
      const value = r * 10;
      digits.push(Math.floor(value / den));
      r = value % den;
      rems.push(r);
    }
    return card(num + "/" + den + ": first 3 decimal digits = ?", Number(digits.join("")),
      "Remainders " + rems.join(", ") + ". Their last digits give the decimal digits " + digits.join(", ") + ".");
  }
  function sopantya() {
    const a = ri(1, 6);
    const A = a, B = a + 3, C = a + 6, D = a + 9;
    const x = -(a + 7);
    const q = "1/((" + xPlus(A) + ")(" + xPlus(B) + ")) + 1/((" + xPlus(A) + ")(" + xPlus(C) + ")) = 1/((" + xPlus(A) + ")(" + xPlus(D) + ")) + 1/((" + xPlus(B) + ")(" + xPlus(C) + ")). x = ?";
    return card(q, x,
      "Ultimate (" + xPlus(D) + ") + twice the penultimate 2(" + xPlus(C) + ") = 3x + " + (3 * a + 21) + " = 0.");
  }
  function gunakaQuadratic() {
    const p = ri(1, 9);
    const q = ri(1, 9);
    const sc = 1 + (p + q) + p * q;
    return card("x² + " + (p + q) + "x + " + (p * q) + " = (x + " + p + ")(x + ?)", q,
      "Coefficient sum 1 + " + (p + q) + " + " + (p * q) + " = " + sc + ". (1 + " + p + ") × (1 + ?) = " + sc + ", so 1 + ? = " + (sc / (1 + p)) + ".");
  }
  function gunakaCubic() {
    const a = ri(1, 5), b = ri(1, 5), c = ri(1, 6);
    const s1 = a + b + c;
    const s2 = a * b + b * c + c * a;
    const s3 = a * b * c;
    const sc = 1 + s1 + s2 + s3;
    return card("x³ + " + s1 + "x² + " + s2 + "x + " + s3 + " = (x + " + a + ")(x + " + b + ")(x + ?)", c,
      "Coefficient sum " + sc + ". (1 + " + a + ")(1 + " + b + ") = " + ((1 + a) * (1 + b)) + ", so 1 + ? = " + sc + " ÷ " + ((1 + a) * (1 + b)) + " = " + (1 + c) + ".");
  }
  function gunitaPair() {
    const a = ri(1, 5), b = ri(1, 9), c = ri(1, 5), d = ri(1, 9);
    const product = (a + b) * (c + d);
    return card("(" + coef(a) + "x + " + b + ")(" + coef(c) + "x + " + d + ") = " + coef(a * c) + "x² + ?x + " + (b * d), a * d + b * c,
      "Product of the sums: " + (a + b) + " × " + (c + d) + " = " + product + ". So ? = " + product + " − " + (a * c) + " − " + (b * d) + ".");
  }
  function gunitaTriple() {
    const a = ri(1, 5), b = ri(1, 5), c = ri(1, 6);
    const s1 = a + b + c;
    const s2 = a * b + b * c + c * a;
    const s3 = a * b * c;
    const product = (1 + a) * (1 + b) * (1 + c);
    return card("(x + " + a + ")(x + " + b + ")(x + " + c + ") = x³ + " + s1 + "x² + ?x + " + s3, s2,
      "Product of the sums: " + (1 + a) + "×" + (1 + b) + "×" + (1 + c) + " = " + product + ". So ? = " + product + " − 1 − " + s1 + " − " + s3 + ".");
  }

  const days = [
    {
      title: "Squares Ending in 5 and Units Adding to 10",
      sutra: "Ekadhikena Purvena",
      meaning: "By one more than the previous one",
      line: "Square numbers ending in 5, and multiply pairs whose units add to 10",
      concept: "Ekadhika means one more. To square a number ending in 5, multiply the part before 5 by one more than itself, then attach 25. If two numbers share the tens digit and their units add to 10, multiply the tens digit by one more than itself, then multiply the units and write them as two digits.",
      steps: [
        step("Problem", "75²", "The digit before 5 is 7."),
        step("One more", "7 × 8 = 56", "Multiply 7 by its Ekadhika, 8."),
        step("Answer", "", "Attach 25 on the right to read 5625.")
      ],
      examples: [
        ex("75²", ["7 × 8 = 56", "attach 25"], 5625),
        ex("43 × 47", ["4 × 5 = 20", "3 × 7 = 21"], 2021),
        ex("115²", ["11 × 12 = 132", "attach 25"], 13225)
      ],
      warmup: { q: "35² = ?", ans: 1225, hint: "3 × 4 = 12, then attach 25." },
      gen: function () { return Math.random() < 0.5 ? squareEnd5() : sameTensSum10(); }
    },
    {
      title: "Subtract from 100, 1,000, and 10,000",
      sutra: "Nikhilam Navatashcaramam Dashatah",
      meaning: "All from 9 and the last from 10",
      line: "Subtract any number from 100, 1,000, or 10,000 with no borrowing",
      concept: "To subtract a number from 100, 1,000, or 10,000, take every digit from 9 and the last digit from 10. Write the number with as many digits as the base has zeros first, so 1000 − 47 uses 047. There is no borrowing, so you can write the answer from left to right.",
      steps: [
        step("Problem", "1000 − 347", "1000 has three zeros, and 347 has three digits."),
        step("All from 9, last from 10", "9 − 3 = 6, 9 − 4 = 5, 10 − 7 = 3", "Take 3 and 4 from 9, and the last digit 7 from 10."),
        step("Answer", "", "Read the digits 6, 5, 3 to get 653.")
      ],
      examples: [
        ex("1000 − 347", ["9−3, 9−4, 10−7"], 653),
        ex("100 − 38", ["9−3, 10−8"], 62),
        ex("1000 − 47", ["047: 9−0, 9−4, 10−7"], 953)
      ],
      warmup: { q: "1000 − 286 = ?", ans: 714, hint: "9−2, 9−8, 10−6." },
      gen: function () {
        return pick([
          function () { return complement(100); },
          function () { return complement(1000); },
          function () { return complement(1000); },
          function () { return complement(10000); }
        ])();
      }
    },
    {
      title: "Multiply Numbers Near a Base",
      sutra: "Nikhilam Navatashcaramam Dashatah",
      meaning: "All from 9 and the last from 10",
      line: "Multiply numbers close to 10, 100, or 1,000 using their gaps from the base",
      concept: "Pick the nearest base: 10, 100, or 1,000. Write each number's gap from the base, negative below it and positive above it. Cross-add one gap to the other number for the left part. Multiply the gaps for the right part, which has as many digits as the base has zeros; carry anything extra into the left part.",
      steps: [
        step("Problem", "96 × 97", "Both are just below 100, with gaps −4 and −3."),
        step("Cross, then multiply gaps", "96 − 3 = 93 | 4 × 3 = 12", "Cross-subtract one gap for the left; multiply the gaps for the right."),
        step("Answer", "", "Join 93 and 12 to read 9312.")
      ],
      examples: [
        ex("96 × 97", ["96 − 3 = 93", "4 × 3 = 12"], 9312),
        ex("104 × 103", ["104 + 3 = 107", "4 × 3 = 12"], 10712),
        ex("12 × 13", ["12 + 3 = 15", "2 × 3 = 6"], 156)
      ],
      warmup: { q: "98 × 97 = ?", ans: 9506, hint: "Gaps −2 and −3. 98 − 3 = 95, and 2 × 3 = 06." },
      gen: nikhilamMul
    },
    {
      title: "Multiply by 9, 99, and 999",
      sutra: "Ekanyunena Purvena",
      meaning: "By one less than the previous one",
      line: "Multiply by a row of nines, and subtract from a round hundred",
      concept: "Multiplying by 9, 99, or 999 works when the number has no more digits than the nines. The left part is one less than the number. The right part is what that left part needs to reach the nines. The same one-less idea gives 700 − 64: write 6, then the complement of 64 from 100.",
      steps: [
        step("Problem", "47 × 99", "47 has two digits, 99 has two nines."),
        step("One less", "47 − 1 = 46", "That is the left part."),
        step("Answer", "", "Right part 99 − 46 = 53, so the product is 4653.")
      ],
      examples: [
        ex("47 × 99", ["47 − 1 = 46", "99 − 46 = 53"], 4653),
        ex("7 × 9", ["7 − 1 = 6", "9 − 6 = 3"], 63),
        ex("358 × 999", ["358 − 1 = 357", "999 − 357 = 642"], 357642)
      ],
      warmup: { q: "36 × 99 = ?", ans: 3564, hint: "35, then 99 − 35 = 64." },
      gen: ekanyunena
    },
    {
      title: "When the Sums Match, That Sum Is Zero",
      sutra: "Shunyam Samyasamuccaye",
      meaning: "When the sum is the same, that sum is zero",
      line: "Solve equal fractions when the numerators and denominators add to the same thing",
      concept: "If N1/D1 = N2/D2 and N1 + N2 is the same expression as D1 + D2, then that common sum is zero. Solve it in one line. Two related cases also follow the sutra: when x is a common factor on both sides, x = 0; and when (x + a)(x + b) = (x + c)(x + d) with ab = cd, x = 0.",
      steps: [
        step("Problem", "(x − 2)/(x − 3) = (x − 6)/(x − 5)", "Add the numerators, then add the denominators."),
        step("Same sum", "2x − 8 = 2x − 8", "Both pairs add to 2x − 8, so set it to zero."),
        step("Answer", "", "2x − 8 = 0 gives x = 4.")
      ],
      examples: [
        ex("(x − 2)/(x − 3) = (x − 6)/(x − 5)", ["2x − 8 = 0"], 4),
        ex("(x − 1)/(x − 4) = (x − 9)/(x − 6)", ["2x − 10 = 0"], 5),
        ex("(x + 3)(x + 8) = (x + 4)(x + 6)", ["3 × 8 = 4 × 6 = 24"], 0)
      ],
      warmup: { q: "(x − 2)/(x − 3) = (x − 6)/(x − 5). x = ?", ans: 4, hint: "Both pairs add to 2x − 8." },
      gen: function () { return Math.random() < 0.75 ? shunyamRatio() : shunyamProduct(); }
    },
    {
      title: "Equations With Swapped Coefficients",
      sutra: "Sankalana-Vyavakalanabhyam",
      meaning: "By addition and by subtraction",
      line: "When x and y swap coefficients, add and subtract to get x + y and x − y",
      concept: "When the coefficients of x and y swap places between two equations, add the equations: both x and y get the same coefficient, so dividing by it gives x + y. Subtract the equations to get x − y in the same way. Then x = (sum + difference) ÷ 2 and y = (sum − difference) ÷ 2.",
      steps: [
        step("Problem", "3x + 2y = 18 and 2x + 3y = 17, find x", "x has 3 and 2, y has 2 and 3, so adding gives 5x + 5y."),
        step("Add both equations", "5x + 5y = 35, so x + y = 7", "3x + 2x = 5x, 2y + 3y = 5y, 18 + 17 = 35; then divide by 5."),
        step("Subtract, then halve", "", "Subtracting gives x − y = 18 − 17 = 1, so x = (7 + 1) ÷ 2 = 4.")
      ],
      examples: [
        ex("3x + 2y = 18 and 2x + 3y = 17. x = ?", ["x + y = 7", "x − y = 1"], 4),
        ex("5x + 2y = 24 and 2x + 5y = 18. x = ?", ["x + y = 6", "x − y = 2"], 4),
        ex("4x + y = 14 and x + 4y = 11. y = ?", ["x + y = 5", "x − y = 1"], 2)
      ],
      warmup: { q: "3x + 2y = 18 and 2x + 3y = 17. x = ?", ans: 4, hint: "x + y = 7 and x − y = 1." },
      gen: sankalana
    },
    {
      title: "Criss-Cross Multiplication",
      sutra: "Urdhva-Tiryagbhyam",
      meaning: "Vertically and crosswise",
      line: "Multiply any two numbers in one line, and multiply simple polynomials",
      concept: "Multiply the right-hand digits vertically, then cross-multiply and add for the middle, then multiply the left-hand digits vertically. Keep one digit in each column and carry the rest to the left. The same pattern multiplies (ax + b)(cx + d): the x coefficient is the cross sum ad + bc.",
      steps: [
        step("Problem", "34 × 27", "Work from right to left."),
        step("Crosswise", "3×7 + 4×2 = 29", "Units 4×7 = 28 (write 8, carry 2), then 29 + 2 = 31."),
        step("Answer", "", "Write 1 carry 3, then 3×2 + 3 = 9, giving 918.")
      ],
      examples: [
        ex("34 × 27", ["4×7 = 28", "3×7 + 4×2 = 29", "3×2 = 6"], 918),
        ex("23 × 14", ["3×4 = 12", "2×4 + 3×1 = 11", "2×1 = 2"], 322),
        ex("(2x + 3)(x + 4): x coefficient", ["2×4 + 3×1"], 11)
      ],
      warmup: { q: "23 × 14 = ?", ans: 322, hint: "Columns 2 | 11 | 12, then carry." },
      gen: function () { return pick([urdhva2x2, urdhva2x2, urdhva3x2, urdhvaPoly])(); }
    },
    {
      title: "Transpose and Adjust",
      sutra: "Paravartya Yojayet",
      meaning: "Transpose and adjust",
      line: "Solve equations by moving terms across, and divide by 11, 12, 13",
      concept: "Move a term to the other side and change its sign. For (x + a)(x + b) = (x + c)(x + d), the x² terms cancel, so x = (cd − ab) ÷ (a + b − c − d). To divide by 12, use the flag −2 instead of 2: bring down the first digit, then add −2 times each new quotient digit to the next dividend digit.",
      steps: [
        step("Problem", "3x + 5 = x + 13", "x and the constants are on both sides."),
        step("Transpose", "3x − x = 13 − 5", "Move x to the left and 5 to the right."),
        step("Answer", "", "2x = 8, so x = 4.")
      ],
      examples: [
        ex("3x + 5 = x + 13", ["2x = 8"], 4),
        ex("(x + 1)(x + 6) = (x + 2)(x + 4)", ["(7 − 6)x = 8 − 6"], 2),
        ex("156 ÷ 12", ["1 | 5 − 2 = 3 | 6 − 6 = 0"], 13)
      ],
      warmup: { q: "5x + 3 = 2x + 18. x = ?", ans: 5, hint: "3x = 15." },
      gen: function () { return pick([paravartyaLinear, paravartyaProduct, paravartyaDivide])(); }
    },
    {
      title: "If One Is in Ratio, the Other Is Zero",
      sutra: "Anurupye Shunyamanyat",
      meaning: "If one is in ratio, the other is zero",
      line: "Spot the unknown that must be zero in a pair of equations",
      concept: "In two equations, compare the x coefficients with the totals. If they are in the same ratio, then y must be zero, and x comes straight from either equation. If instead the y coefficients match the totals' ratio, then x is zero.",
      steps: [
        step("Problem", "2x + 3y = 6 and 6x + 7y = 18", "Compare the x coefficients with the totals."),
        step("Same ratio", "2 : 6 = 6 : 18", "Both are 1 : 3, so y = 0."),
        step("Answer", "", "Then 2x = 6, so x = 3.")
      ],
      examples: [
        ex("2x + 3y = 6 and 6x + 7y = 18. x = ?", ["2 : 6 = 6 : 18", "y = 0"], 3),
        ex("3x + 5y = 12 and 9x + 4y = 36. x = ?", ["3 : 9 = 12 : 36", "y = 0"], 4),
        ex("4x + 2y = 20 and 8x + 7y = 40. y = ?", ["4 : 8 = 20 : 40"], 0)
      ],
      warmup: { q: "2x + 3y = 6 and 6x + 7y = 18. x = ?", ans: 3, hint: "2 : 6 matches 6 : 18, so y = 0." },
      gen: anurupye
    },
    {
      title: "Completing the Square and the Cube",
      sutra: "Puranapuranabhyam",
      meaning: "By the completion or non-completion",
      line: "Complete the square to solve quadratics, and complete the cube for cubics",
      concept: "Add what is missing to turn x² + bx into a perfect square: (x + b/2)². Then take square roots on both sides. For cubics such as x³ + 6x² + 11x + 6 = 0, complete the cube (x + 2)³ and the leftover becomes −(x + 2), which gives every root at once.",
      steps: [
        step("Problem", "x² + 6x − 16 = 0, positive root", "Half of 6 is 3, so complete (x + 3)²."),
        step("Complete", "(x + 3)² = 16 + 9 = 25", "So x + 3 = 5 or x + 3 = −5."),
        step("Answer", "", "Roots 2 and −8, so the positive root is 2.")
      ],
      examples: [
        ex("x² + 6x − 16 = 0, positive root", ["(x + 3)² = 25"], 2),
        ex("x² − 2x − 15 = 0, positive root", ["(x − 1)² = 16"], 5),
        ex("x³ + 6x² + 11x + 6 = 0, largest root", ["(x + 2)³ − (x + 2) = 0"], -1)
      ],
      warmup: { q: "x² + 6x − 16 = 0. Positive root = ?", ans: 2, hint: "(x + 3)² = 25." },
      gen: function () { return Math.random() < 0.65 ? puranaQuadratic() : puranaCubic(); }
    },
    {
      title: "Quadratic Roots by the Differential",
      sutra: "Chalana-Kalanabhyam",
      meaning: "Differences and similarities",
      line: "Find both roots of a quadratic from its first differential",
      concept: "For x² + bx + c = 0, the first differential is 2x + b. It equals plus or minus the square root of the discriminant, b² − 4c. That gives both roots at once. A quadratic always has two roots here, so read the question for which one it wants.",
      steps: [
        step("Problem", "x² − 7x + 12 = 0, larger root", "The first differential is 2x − 7."),
        step("Differential", "2x − 7 = ±√(49 − 48) = ±1", "So 2x = 8 or 2x = 6."),
        step("Answer", "", "Roots 4 and 3, so the larger root is 4.")
      ],
      examples: [
        ex("x² − 7x + 12 = 0, larger root", ["2x − 7 = ±1", "roots 4 and 3"], 4),
        ex("x² − 9x + 20 = 0, smaller root", ["2x − 9 = ±1", "roots 5 and 4"], 4),
        ex("x² − 10x + 16 = 0, larger root", ["2x − 10 = ±6", "roots 8 and 2"], 8)
      ],
      warmup: { q: "x² − 7x + 12 = 0. Larger root = ?", ans: 4, hint: "2x − 7 = ±1." },
      gen: chalana
    },
    {
      title: "Squares and Cubes Near a Base",
      sutra: "Yavadunam",
      meaning: "Whatever the extent of its deficiency",
      line: "Square numbers near 50, 100, and 1,000, and cube numbers near 100",
      concept: "Find the gap from the base. For a square, the left part is the number plus the same gap, and the right part is the gap squared. Near 50, the left part is 25 plus the gap. For a cube near 100, the parts are the number plus twice the gap, three times the gap squared, and the gap cubed.",
      steps: [
        step("Problem", "98²", "98 is 2 below 100."),
        step("Reduce by the gap", "98 − 2 = 96", "That is the left part."),
        step("Answer", "", "Right part is 2² = 04, so 9604.")
      ],
      examples: [
        ex("98²", ["98 − 2 = 96", "2² = 04"], 9604),
        ex("104²", ["104 + 4 = 108", "4² = 16"], 10816),
        ex("102³", ["102 + 4 = 106", "3×4 = 12", "2³ = 08"], 1061208)
      ],
      warmup: { q: "97² = ?", ans: 9409, hint: "97 − 3 = 94, then 3² = 09." },
      gen: function () { return pick([yavadunamSquare100, yavadunamSquare100, yavadunamSquare50, yavadunamSquare1000, yavadunamCube])(); }
    },
    {
      title: "Averages by Part and Whole",
      sutra: "Vyashtisamanstih",
      meaning: "Part and whole",
      line: "Find an average from a round assumed mean and the deviations",
      concept: "Choose a round number near the middle as the assumed mean. Each value is a part made of that mean plus a small deviation. Add the deviations, divide by how many values there are, and add that to the assumed mean to get the whole average.",
      steps: [
        step("Problem", "Average of 48, 53, 55", "Assume 50."),
        step("Deviations", "−2, +3, +5", "They total 6, and 6 ÷ 3 = 2."),
        step("Answer", "", "50 plus 2 gives an average of 52.")
      ],
      examples: [
        ex("Average of 48, 53, 55", ["assume 50", "6 ÷ 3 = 2"], 52),
        ex("Average of 67, 71, 74, 72", ["assume 70", "4 ÷ 4 = 1"], 71),
        ex("Average of 38, 41, 35", ["assume 40", "−6 ÷ 3 = −2"], 38)
      ],
      warmup: { q: "Average of 48, 53, 55 = ?", ans: 52, hint: "Deviations from 50 total 6." },
      gen: vyashti
    },
    {
      title: "Decimals of Fractions Ending in 9",
      sutra: "Shesanyankena Charamena",
      meaning: "The remainders by the last digit",
      line: "Read the decimal of n/19, n/29, … from the chain of remainders",
      concept: "Divide step by step, keeping only the remainders. Each new remainder is ten times the last one, minus as many denominators as fit. When the denominator ends in 9, the last digit of each remainder is the next decimal digit, so the decimal is read straight from the remainder chain.",
      steps: [
        step("Problem", "2/19: first 3 decimal digits", "Start with remainder 2."),
        step("Remainders", "2 → 1 → 10 → 5", "Each remainder is 10 × previous, minus as many 19s as fit."),
        step("Answer", "", "Their last digits are 1, 0, 5, so the digits are 105.")
      ],
      examples: [
        ex("2/19: first 3 decimal digits", ["remainders 1, 10, 5"], 105),
        ex("3/29: first 3 decimal digits", ["remainders 1, 10, 13"], 103),
        ex("5/39: first 3 decimal digits", ["remainders 11, 32, 8"], 128)
      ],
      warmup: { q: "2/19: first 3 decimal digits = ?", ans: 105, hint: "Remainders 1, 10, 5." },
      gen: shesanyankena
    },
    {
      title: "The Ultimate and Twice the Penultimate",
      sutra: "Sopantyadvayamantyam",
      meaning: "The ultimate and twice the penultimate",
      line: "Solve a four-factor fraction equation in one line",
      concept: "When the factors A, B, C, D step evenly and the equation is 1/(AB) + 1/(AC) = 1/(AD) + 1/(BC), add the last factor D to twice the one before it, C. Set D + 2C to zero. Here the factors step by 3: (x + 2), (x + 5), (x + 8), (x + 11).",
      steps: [
        step("Problem", "1/((x + 2)(x + 5)) + 1/((x + 2)(x + 8)) = 1/((x + 2)(x + 11)) + 1/((x + 5)(x + 8))", "Factors step by 3."),
        step("Ultimate and twice penultimate", "(x + 11) + 2(x + 8) = 0", "That simplifies to 3x + 27 = 0."),
        step("Answer", "", "So x = −9.")
      ],
      examples: [
        ex("Factors x + 2, x + 5, x + 8, x + 11", ["(x + 11) + 2(x + 8) = 0"], -9),
        ex("Factors x + 1, x + 4, x + 7, x + 10", ["(x + 10) + 2(x + 7) = 0"], -8),
        ex("Factors x + 3, x + 6, x + 9, x + 12", ["(x + 12) + 2(x + 9) = 0"], -10)
      ],
      warmup: { q: "Factors x + 1, x + 4, x + 7, x + 10. x = ?", ans: -8, hint: "(x + 10) + 2(x + 7) = 0." },
      gen: sopantya
    },
    {
      title: "Finding a Missing Factor",
      sutra: "Gunakasamuchyah",
      meaning: "The factors of the sum equal the sum of the factors",
      line: "Use coefficient sums to find or check a factor",
      concept: "Put x = 1. The sum of a polynomial's coefficients must equal the product of the coefficient sums of its factors. So if one factor is missing, divide the total coefficient sum by the sums you already know.",
      steps: [
        step("Problem", "x² + 9x + 20 = (x + 4)(x + ?)", "Add the coefficients on the left."),
        step("Coefficient sums", "1 + 9 + 20 = 30", "So (1 + 4) × (1 + ?) must also make 30."),
        step("Answer", "", "30 ÷ 5 = 6, so the missing factor is x + 5.")
      ],
      examples: [
        ex("x² + 9x + 20 = (x + 4)(x + ?)", ["30 ÷ 5 = 6"], 5),
        ex("x² + 8x + 12 = (x + 2)(x + ?)", ["21 ÷ 3 = 7"], 6),
        ex("x³ + 6x² + 11x + 6 = (x + 1)(x + 2)(x + ?)", ["24 ÷ 6 = 4"], 3)
      ],
      warmup: { q: "x² + 9x + 20 = (x + 4)(x + ?)", ans: 5, hint: "30 ÷ 5 = 6, so 1 + ? = 6." },
      gen: function () { return Math.random() < 0.6 ? gunakaQuadratic() : gunakaCubic(); }
    },
    {
      title: "Checking an Expansion",
      sutra: "Gunitasamuchyah",
      meaning: "The product of the sum equals the sum of the products",
      line: "Use the product of coefficient sums to find a missing term in an expansion",
      concept: "Multiply the coefficient sums of the brackets. That product must equal the coefficient sum of the expanded answer. If one coefficient in the expansion is missing, subtract the known coefficients from that product.",
      steps: [
        step("Problem", "(2x + 3)(x + 5) = 2x² + ?x + 15", "Add each bracket's coefficients."),
        step("Product of sums", "5 × 6 = 30", "The expansion's coefficients must also add to 30."),
        step("Answer", "", "30 − 2 − 15 leaves 13, the missing coefficient.")
      ],
      examples: [
        ex("(2x + 3)(x + 5) = 2x² + ?x + 15", ["5 × 6 = 30", "30 − 2 − 15"], 13),
        ex("(x + 4)(3x + 2) = 3x² + ?x + 8", ["5 × 5 = 25", "25 − 3 − 8"], 14),
        ex("(x + 1)(x + 2)(x + 3) = x³ + 6x² + ?x + 6", ["2×3×4 = 24", "24 − 1 − 6 − 6"], 11)
      ],
      warmup: { q: "(2x + 3)(x + 5) = 2x² + ?x + 15", ans: 13, hint: "5 × 6 = 30, then 30 − 2 − 15." },
      gen: function () { return Math.random() < 0.6 ? gunitaPair() : gunitaTriple(); }
    }
  ];

  function vedicSutraDay(dayNum) {
    const day = Math.max(1, Math.min(days.length, Number(dayNum) || 1));
    return pack(day, days[day - 1]);
  }

  if (typeof window !== "undefined") window.vedicSutraDay = vedicSutraDay;
  if (typeof module !== "undefined") module.exports = { vedicSutraDay: vedicSutraDay };
})();
