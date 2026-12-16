/* Vedic day curricula, shaped for the Fusion day list, trick popup, and sprint. */
(function () {
  function load14() {
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const GEN = {
      // Day 1: Lightning Subtraction from Powers of 10 (1000 or 10000)
      day1: () => {
        const is10k = Math.random() < 0.45;
        const base = is10k ? 10000 : 1000;
        let x;
        do {
          x = is10k ? rand(1111, 8889) : rand(111, 889);
        } while (x % 10 === 0); // ensure clean "last from 10"
        const ans = base - x;
        const digits = String(x).split("").map(Number);
        const steps = digits.map((d, idx) =>
          idx === digits.length - 1 ? `(10−${d})=${10 - d}` : `(9−${d})=${9 - d}`
        ).join(", ");
        return {
          q: `${base} − ${x}`,
          a: String(ans),
          hint: `All from 9, last from 10: ${steps} → ${ans}.`
        };
      },

      // Day 2: Squaring Numbers Ending in 5 (15² to 125²)
      day2: () => {
        const t = rand(1, 12);
        const n = t * 10 + 5;
        const first = t * (t + 1);
        return {
          q: `${n}²`,
          a: String(n * n),
          hint: `Multiply ${t} × (${t}+1) = ${first}, then attach 25 → ${n * n}.`
        };
      },

      // Day 3: Multiplying Any Number by 11 (2-digit and 3-digit)
      day3: () => {
        const is3d = Math.random() < 0.45;
        const x = is3d ? rand(112, 684) : rand(13, 89);
        const ans = x * 11;
        if (!is3d) {
          const t = Math.floor(x / 10), u = x % 10;
          return {
            q: `${x} × 11`,
            a: String(ans),
            hint: `Place ${t}+${u}=${t + u} between ${t} and ${u} (carry 1 if ≥10) → ${ans}.`
          };
        }
        const h = Math.floor(x / 100), t = Math.floor((x % 100) / 10), u = x % 10;
        return {
          q: `${x} × 11`,
          a: String(ans),
          hint: `Keep ${u}, add ${t}+${u}=${t + u}, add ${h}+${t}=${h + t}, keep ${h} (with carries) → ${ans}.`
        };
      },

      // Day 4: Same First Digit, Last Digits Sum to 10
      day4: () => {
        const t = rand(2, 9);
        const u = rand(1, 9);
        const a = t * 10 + u;
        const b = t * 10 + (10 - u);
        const left = t * (t + 1);
        const right = String(u * (10 - u)).padStart(2, "0");
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Left: ${t} × ${t + 1} = ${left}. Right: ${u} × ${10 - u} = ${right} → ${a * b}.`
        };
      },

      // Day 5: Base Multiplication Below 100
      day5: () => {
        const a = rand(86, 99), b = rand(86, 99);
        const da = 100 - a, db = 100 - b;
        const left = a - db;
        const right = da * db;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Deficits: −${da}, −${db}. Left: ${a}−${db}=${left} (hundreds). Right: ${da}×${db}=${right} → ${a * b}.`
        };
      },

      // Day 6: Base Multiplication Above 100
      day6: () => {
        const a = rand(101, 114), b = rand(101, 114);
        const da = a - 100, db = b - 100;
        const left = a + db;
        const right = da * db;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Surplus: +${da}, +${db}. Left: ${a}+${db}=${left} (hundreds). Right: ${da}×${db}=${right} → ${a * b}.`
        };
      },

      // Day 7: Week 1 Speed Mix (Days 1–6)
      day7: () => pick([GEN.day1, GEN.day2, GEN.day3, GEN.day4, GEN.day5, GEN.day6])(),

      // Day 8: Instant Multiplication by 99 & 999
      day8: () => {
        const is999 = Math.random() < 0.45;
        if (is999) {
          const x = rand(112, 895);
          return {
            q: `${x} × 999`,
            a: String(x * 999),
            hint: `Left: ${x}−1 = ${x - 1}. Right: 1000−${x} = ${String(1000 - x).padStart(3, "0")} → ${x * 999}.`
          };
        }
        const x = rand(12, 98);
        return {
          q: `${x} × 99`,
          a: String(x * 99),
          hint: `Left: ${x}−1 = ${x - 1}. Right: 100−${x} = ${String(100 - x).padStart(2, "0")} → ${x * 99}.`
        };
      },

      // Day 9: Universal 2-Digit Criss-Cross (Urdhva-Tiryagbhyam)
      day9: () => {
        const a = rand(13, 79), b = rand(13, 79);
        const a1 = Math.floor(a / 10), a0 = a % 10;
        const b1 = Math.floor(b / 10), b0 = b % 10;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Right: ${a0}×${b0}=${a0 * b0}. Cross: (${a1}×${b0}+${a0}×${b1})=${a1 * b0 + a0 * b1}. Left: ${a1}×${b1}=${a1 * b1}. Carry right-to-left → ${a * b}.`
        };
      },

      // Day 10: Fast Doubling & Halving (×5, ×25, ×50)
      day10: () => {
        const mult = pick([5, 25, 50]);
        if (mult === 5) {
          const x = rand(14, 148) * 2;
          return { q: `${x} × 5`, a: String(x * 5), hint: `Halve ${x} (${x / 2}) and multiply by 10 → ${x * 5}.` };
        }
        if (mult === 25) {
          const x = rand(6, 48) * 4;
          return { q: `${x} × 25`, a: String(x * 25), hint: `Divide ${x} by 4 (${x / 4}) and attach 00 → ${x * 25}.` };
        }
        const x = rand(12, 96) * 2;
        return { q: `${x} × 50`, a: String(x * 50), hint: `Halve ${x} (${x / 2}) and attach 00 → ${x * 50}.` };
      },

      // Day 11: Squaring Numbers Near 50
      day11: () => {
        const n = rand(38, 64);
        const d = n - 50;
        return {
          q: `${n}²`,
          a: String(n * n),
          hint: `Diff d = ${d >= 0 ? "+" + d : d}. Left: 25 + (${d}) = ${25 + d}. Right: (${d})² = ${d * d} (2 digits) → ${n * n}.`
        };
      },

      // Day 12: Instant Cube Roots of Perfect Cubes (11³ to 99³)
      day12: () => {
        const r = rand(11, 99);
        const cube = r * r * r;
        const last = cube % 10;
        const tens = Math.floor(r / 10);
        const units = r % 10;
        const leftPart = Math.floor(cube / 1000);
        return {
          q: `∛${cube}`,
          a: String(r),
          hint: `Ends in ${last} → units digit is ${units}. Drop last 3 digits (${leftPart}): largest cube ≤ ${leftPart} is ${tens}³=${tens ** 3} → ${r}.`
        };
      },

      // Day 13: Fast Division by 9 (Exact 3-digit multiples of 9)
      day13: () => {
        const q = rand(12, 99);
        const n = q * 9;
        const h = Math.floor(n / 100), t = Math.floor((n % 100) / 10);
        return {
          q: `${n} ÷ 9`,
          a: String(q),
          hint: `Cumulative digit sum: first digit ${h}, next ${h}+${t}=${h + t}, plus carry from last digit sum = 9 → ${q}.`
        };
      },

      // Day 14: Grand 14-Day Sprint Challenge (All Techniques)
      day14: () => pick([
        GEN.day1, GEN.day2, GEN.day3, GEN.day4, GEN.day5, GEN.day6,
        GEN.day8, GEN.day9, GEN.day10, GEN.day11, GEN.day12, GEN.day13
      ])()
    };

    /* ==========================================================================
       2. COMPLETE 14-DAY STANDALONE SPRINT CURRICULUM
       ========================================================================== */
    const CURRICULUM = [
      {
        day: 1, week: 1,
        title: "Lightning Subtraction from Powers of 10",
        sutra: "Nikhilam Navatashcaramam Dashatah",
        meaning: "All from 9 and the last from 10",
        steps: [
          "Move from left to right across the number being subtracted.",
          "Subtract every digit from 9 except the final non-zero digit.",
          "Subtract the final non-zero digit from 10.",
          "Read out the exact answer instantly with zero borrowing."
        ],
        example: { p: "1000 − 347", s: "9−3 = 6, 9−4 = 5, 10−7 = 3", a: "653" },
        gen: GEN.day1
      },
      {
        day: 2, week: 1,
        title: "Squaring Numbers Ending in 5",
        sutra: "Ekadhikena Purvena",
        meaning: "By one more than the previous one",
        steps: [
          "Take the digit(s) before 5 (call it n).",
          "Multiply n by the next integer (n + 1).",
          "Attach 25 to the right of that product."
        ],
        example: { p: "75²", s: "7 × 8 = 56, attach 25", a: "5625" },
        gen: GEN.day2
      },
      {
        day: 3, week: 1,
        title: "Multiplying Any Number by 11",
        sutra: "Antyayoreva (Adjacent Digit Addition)",
        meaning: "Sum neighboring digits right-to-left",
        steps: [
          "Write down the last digit on the right.",
          "Add each pair of adjacent digits moving right-to-left (carry 1 if sum ≥ 10).",
          "Write the first digit (plus any carry) on the left."
        ],
        example: { p: "258 × 11", s: "8 | 5+8=13 (3, c1) | 2+5+1=8 | 2", a: "2838" },
        gen: GEN.day3
      },
      {
        day: 4, week: 1,
        title: "Same First Digit, Last Digits Sum to 10",
        sutra: "Ekadhikena Purvena",
        meaning: "By one more than the previous one",
        steps: [
          "Confirm both numbers share the same tens digit and their units digits add up to 10.",
          "Left part: multiply the tens digit by (tens + 1).",
          "Right part: multiply the two units digits (always write as 2 digits, e.g., 09)."
        ],
        example: { p: "43 × 47", s: "Left: 4 × 5 = 20 | Right: 3 × 7 = 21", a: "2021" },
        gen: GEN.day4
      },
      {
        day: 5, week: 1,
        title: "Base Multiplication Below 100",
        sutra: "Nikhilam",
        meaning: "Base 100 deficit method",
        steps: [
          "Find how much each number is below 100 (its deficit).",
          "Left part: cross-subtract one deficit from the other number.",
          "Right part: multiply the two deficits (write as 2 digits, carrying hundreds if ≥ 100)."
        ],
        example: { p: "94 × 97", s: "Deficits: −6, −3 → Left: 94−3 = 91 | Right: 6×3 = 18", a: "9118" },
        gen: GEN.day5
      },
      {
        day: 6, week: 1,
        title: "Base Multiplication Above 100",
        sutra: "Nikhilam",
        meaning: "Base 100 surplus method",
        steps: [
          "Find how much each number is above 100 (its surplus).",
          "Left part: cross-add one surplus to the other number.",
          "Right part: multiply the two surpluses (write as 2 digits, carrying if ≥ 100)."
        ],
        example: { p: "104 × 108", s: "Surplus: +4, +8 → Left: 104+8 = 112 | Right: 4×8 = 32", a: "11232" },
        gen: GEN.day6
      },
      {
        day: 7, week: 1,
        title: "Week 1 Speed Mix",
        sutra: "Week 1 Consolidation",
        meaning: "Rapid pattern recognition across Days 1–6",
        steps: [
          "Spot the shortcut pattern in the first 1 second.",
          "Apply Nikhilam, Ekadhikena, or ×11 without scratch paper.",
          "Score 18/20 or higher to earn your Week 1 Gold Medal."
        ],
        example: { p: "82 × 88", s: "Same tens (8), units sum to 10 → 8×9=72 | 2×8=16", a: "7216" },
        gen: GEN.day7
      },
      {
        day: 8, week: 2,
        title: "Instant Multiplication by 99 & 999",
        sutra: "Ekanyunena Purvena",
        meaning: "By one less than the previous",
        steps: [
          "Left part: subtract 1 from the number being multiplied.",
          "Right part: take the complement of that number from 100 (for ×99) or 1000 (for ×999).",
          "Combine both parts side by side."
        ],
        example: { p: "47 × 99", s: "Left: 47 − 1 = 46 | Right: 100 − 47 = 53", a: "4653" },
        gen: GEN.day8
      },
      {
        day: 9, week: 2,
        title: "Universal 2-Digit Criss-Cross Multiplication",
        sutra: "Urdhva-Tiryagbhyam",
        meaning: "Vertically and Crosswise",
        steps: [
          "Right: multiply the two units digits vertically.",
          "Middle: cross-multiply tens × units and add both products (plus any carry).",
          "Left: multiply the two tens digits vertically (plus any carry)."
        ],
        example: { p: "34 × 27", s: "4×7=28 (8, c2) → (3×7+4×2)+2=31 (1, c3) → 3×2+3=9", a: "918" },
        gen: GEN.day9
      },
      {
        day: 10, week: 2,
        title: "Fast Doubling & Halving (×5, ×25, ×50)",
        sutra: "Anurupyena",
        meaning: "Proportional scaling with powers of 10",
        steps: [
          "For ×5: halve the number and multiply by 10 (attach 0).",
          "For ×25: divide the number by 4 (halve twice) and attach 00.",
          "For ×50: halve the number and attach 00."
        ],
        example: { p: "36 × 25", s: "36 ÷ 4 = 9 → attach 00", a: "900" },
        gen: GEN.day10
      },
      {
        day: 11, week: 2,
        title: "Squaring Numbers Near 50",
        sutra: "Yavadunam",
        meaning: "Whatever the extent of its deficiency or surplus",
        steps: [
          "Find the difference d = n − 50 (negative if below 50, positive if above).",
          "Left part: compute 25 + d.",
          "Right part: compute d² (always write as 2 digits, carrying if ≥ 100)."
        ],
        example: { p: "57²", s: "d = +7 → Left: 25 + 7 = 32 | Right: 7² = 49", a: "3249" },
        gen: GEN.day11
      },
      {
        day: 12, week: 2,
        title: "Instant Cube Roots of Perfect Cubes",
        sutra: "Vilokanam",
        meaning: "By mere observation (up to 99³)",
        steps: [
          "Look at the last digit: 2↔8 and 3↔7 swap; all other digits (0,1,4,5,6,9) stay the same. That gives the units digit.",
          "Ignore the last 3 digits of the number.",
          "Find the largest single-digit cube ≤ the remaining left part. That gives the tens digit."
        ],
        example: { p: "∛42875", s: "Ends in 5 → units 5. Left 42: 3³=27 ≤ 42 < 64 → tens 3", a: "35" },
        gen: GEN.day12
      },
      {
        day: 13, week: 2,
        title: "Fast Division by 9",
        sutra: "Nikhilam Division",
        meaning: "Cumulative digit sum from left to right",
        steps: [
          "Bring down the first digit as the first digit of the quotient.",
          "Add the first digit to the second digit for the next quotient digit.",
          "Since it is an exact multiple of 9, add the final carry (+1) from the last digit sum."
        ],
        example: { p: "243 ÷ 9", s: "2 | 2+4=6 | 6+3=9 (+1 carry to 6) → 27", a: "27" },
        gen: GEN.day13
      },
      {
        day: 14, week: 2,
        title: "Grand 14-Day Sprint Challenge",
        sutra: "Complete Sprint Mastery",
        meaning: "All 12 Vedic shortcuts in one final speed test",
        steps: [
          "Identify the fastest technique for each problem immediately.",
          "Maintain steady accuracy without reaching for a calculator.",
          "Complete all 20 questions to earn your 14-Day Sprint Medal!"
        ],
        example: { p: "96 × 94", s: "Deficits −4, −6 → 90 | 24", a: "9024" },
        gen: GEN.day14
      }
    ];
    return CURRICULUM;
  }
  function load60() {
    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const digitalRoot = (n) => (n === 0 ? 0 : 1 + ((n - 1) % 9));
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

    // Helper generators for each of the 60 days (100% mathematically accurate)
    const G = {
      comp100: () => {
        const x = rand(11, 89);
        const a = 100 - x;
        const d1 = Math.floor(x / 10), d2 = x % 10;
        return {
          q: `100 − ${x}`,
          a: String(a),
          hint: d2 === 0 ? `10 − ${d1} = ${10 - d1}, attach 0 → ${a}.` : `All from 9, last from 10: (9−${d1})=${9 - d1}, (10−${d2})=${10 - d2} → ${a}.`
        };
      },
      comp1000: () => {
        const x = rand(111, 889);
        const a = 1000 - x;
        const h = Math.floor(x / 100), t = Math.floor((x % 100) / 10), u = x % 10;
        return {
          q: `1000 − ${x}`,
          a: String(a),
          hint: `Subtract hundreds & tens from 9, last non-zero digit from 10: 1000 − ${x} = ${a}.`
        };
      },
      comp10000: () => {
        const x = rand(1111, 8889);
        return { q: `10000 − ${x}`, a: String(10000 - x), hint: `Apply "All from 9, last from 10" from left to right → ${10000 - x}.` };
      },
      subBase: () => {
        const base = rand(2, 9) * 100;
        const x = rand(12, 88);
        return {
          q: `${base} − ${x}`,
          a: String(base - x),
          hint: `Reduce ${base / 100} by 1 to ${base / 100 - 1}, then take complement of ${x} from 100 (${100 - x}) → ${base - x}.`
        };
      },
      leftAdd2: () => {
        const x = rand(23, 89), y = rand(14, 78);
        return {
          q: `${x} + ${y}`,
          a: String(x + y),
          hint: `Add tens first: ${Math.floor(x / 10) * 10} + ${Math.floor(y / 10) * 10} = ${(Math.floor(x / 10) + Math.floor(y / 10)) * 10}, then add ones (${x % 10}+${y % 10}=${(x % 10) + (y % 10)}) → ${x + y}.`
        };
      },
      leftAdd3: () => {
        const x = rand(125, 685), y = rand(115, 310);
        return {
          q: `${x} + ${y}`,
          a: String(x + y),
          hint: `Add left-to-right: hundreds (${Math.floor(x / 100) * 100 + Math.floor(y / 100) * 100}), then tens, then ones → ${x + y}.`
        };
      },
      leftSub2: () => {
        const x = rand(52, 98), y = rand(14, 49);
        return {
          q: `${x} − ${y}`,
          a: String(x - y),
          hint: `Subtract tens: ${x} − ${Math.floor(y / 10) * 10} = ${x - Math.floor(y / 10) * 10}, then subtract ${y % 10} → ${x - y}.`
        };
      },
      vinculumSub: () => {
        const x = rand(412, 895), y = rand(128, 389);
        return {
          q: `${x} − ${y}`,
          a: String(x - y),
          hint: `Round ${y} up to ${Math.ceil(y / 10) * 10}, subtract, then add back ${Math.ceil(y / 10) * 10 - y} → ${x - y}.`
        };
      },
      mul11_2d: () => {
        const x = rand(12, 89);
        const t = Math.floor(x / 10), u = x % 10;
        return {
          q: `${x} × 11`,
          a: String(x * 11),
          hint: `Split ${t} and ${u}, place sum (${t + u}) in middle (carry if ≥10) → ${x * 11}.`
        };
      },
      mul11_3d: () => {
        const x = rand(112, 785);
        return {
          q: `${x} × 11`,
          a: String(x * 11),
          hint: `Keep outer digits and add adjacent pairs right-to-left → ${x * 11}.`
        };
      },
      mul12: () => {
        const x = rand(13, 84);
        return {
          q: `${x} × 12`,
          a: String(x * 12),
          hint: `Compute ${x} × 10 (${x * 10}) + ${x} × 2 (${x * 2}) = ${x * 12}.`
        };
      },
      mul9: () => {
        const x = rand(12, 88);
        return {
          q: `${x} × 9`,
          a: String(x * 9),
          hint: `Multiply by 10 (${x * 10}) and subtract ${x} → ${x * 9}.`
        };
      },
      mul99: () => {
        const x = rand(12, 98);
        return {
          q: `${x} × 99`,
          a: String(x * 99),
          hint: `Left part: ${x} − 1 = ${x - 1}. Right part: 100 − ${x} = ${String(100 - x).padStart(2, "0")} → ${x * 99}.`
        };
      },
      mul999: () => {
        const x = rand(112, 895);
        return {
          q: `${x} × 999`,
          a: String(x * 999),
          hint: `Left part: ${x} − 1 = ${x - 1}. Right part: 1000 − ${x} = ${String(1000 - x).padStart(3, "0")} → ${x * 999}.`
        };
      },
      sqEnd5: () => {
        const t = rand(1, 12);
        const n = t * 10 + 5;
        return {
          q: `${n}²`,
          a: String(n * n),
          hint: `Multiply ${t} × (${t}+1) = ${t * (t + 1)}, then attach 25 → ${n * n}.`
        };
      },
      digRoot: () => {
        const x = rand(124, 9876);
        return {
          q: `Digital Root of ${x}`,
          a: String(digitalRoot(x)),
          hint: `Cast out 9s and sum remaining digits until 1 digit remains → ${digitalRoot(x)}.`
        };
      },
      doubling: () => {
        const x = rand(14, 95), mult = pick([4, 8]);
        return {
          q: `${x} × ${mult}`,
          a: String(x * mult),
          hint: mult === 4 ? `Double twice: ${x} → ${x * 2} → ${x * 4}.` : `Double three times: ${x} → ${x * 2} → ${x * 4} → ${x * 8}.`
        };
      },
      halving: () => {
        const base = rand(12, 48) * 4;
        const div = pick([2, 4]);
        return {
          q: `${base} ÷ ${div}`,
          a: String(base / div),
          hint: div === 2 ? `Halve ${base} once → ${base / 2}.` : `Halve twice: ${base} → ${base / 2} → ${base / 4}.`
        };
      },
      mul15: () => {
        const x = rand(12, 86) * 2;
        return {
          q: `${x} × 15`,
          a: String(x * 15),
          hint: `Add half of ${x} (${x / 2}) to ${x} = ${x + x / 2}, then ×10 → ${x * 15}.`
        };
      },
      // Level 2: Days 21-40
      nikhilam10: () => {
        const a = rand(11, 19), b = rand(11, 19);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Base 10: (${a}+${b - 10})=${a + b - 10} tens, plus (${a - 10}×${b - 10}=${(a - 10) * (b - 10)}) → ${a * b}.`
        };
      },
      nikhilam100Below: () => {
        const a = rand(88, 99), b = rand(88, 99);
        const da = 100 - a, db = 100 - b;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Deficits: -${da}, -${db}. Left: ${a}−${db}=${a - db}. Right: ${da}×${db}=${String(da * db).padStart(2, "0")} → ${a * b}.`
        };
      },
      nikhilam100Above: () => {
        const a = rand(101, 114), b = rand(101, 114);
        const da = a - 100, db = b - 100;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Surplus: +${da}, +${db}. Left: ${a}+${db}=${a + db}. Right: ${da}×${db}=${String(da * db).padStart(2, "0")} → ${a * b}.`
        };
      },
      nikhilam100Mixed: () => {
        const a = rand(102, 112), b = rand(91, 98);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Cross-add: ${a}−${100 - b}=${a - (100 - b)} hundreds, minus (${a - 100}×${100 - b}) → ${a * b}.`
        };
      },
      nikhilam1000: () => {
        const a = rand(985, 998), b = rand(985, 998);
        const da = 1000 - a, db = 1000 - b;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Base 1000: Left = ${a}−${db}=${a - db}, Right = ${da}×${db} (3 digits) → ${a * b}.`
        };
      },
      subBase50: () => {
        const a = rand(44, 58), b = rand(44, 58);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Sub-base 50 (half of 100): take half of (${a}+${b - 50}) hundreds, add (${a - 50}×${b - 50}) → ${a * b}.`
        };
      },
      subBase200: () => {
        const a = rand(194, 208), b = rand(194, 208);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Sub-base 200 (2×100): double (${a}+${b - 200}) hundreds, add (${a - 200}×${b - 200}) → ${a * b}.`
        };
      },
      sameTensSum10: () => {
        const t = rand(2, 9), u = rand(1, 9);
        const a = t * 10 + u, b = t * 10 + (10 - u);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Tens: ${t}×${t + 1}=${t * (t + 1)}. Units: ${u}×${10 - u}=${String(u * (10 - u)).padStart(2, "0")} → ${a * b}.`
        };
      },
      sameUnitsSum10: () => {
        const t = rand(1, 9), u = rand(2, 9);
        const a = t * 10 + u, b = (10 - t) * 10 + u;
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Left: (${t}×${10 - t})+${u}=${t * (10 - t) + u}. Right: ${u}×${u}=${String(u * u).padStart(2, "0")} → ${a * b}.`
        };
      },
      urdhva2x2Easy: () => {
        const a = rand(12, 43), b = rand(12, 43);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Criss-Cross: (${Math.floor(a / 10)}×${Math.floor(b / 10)}) | (${Math.floor(a / 10)}×${b % 10}+${a % 10}×${Math.floor(b / 10)}) | (${a % 10}×${b % 10}) → ${a * b}.`
        };
      },
      urdhva2x2Hard: () => {
        const a = rand(45, 96), b = rand(45, 96);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Urdhva Tiryagbhyam 2×2 with carries → ${a * b}.`
        };
      },
      urdhva3x2: () => {
        const a = rand(112, 425), b = rand(12, 34);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `Treat ${b} as 0${b} and apply 3-step Criss-Cross → ${a * b}.`
        };
      },
      urdhva3x3: () => {
        const a = rand(105, 324), b = rand(105, 324);
        return {
          q: `${a} × ${b}`,
          a: String(a * b),
          hint: `5-step star pattern (I, X, *, X, I) from right to left → ${a * b}.`
        };
      },
      sqNear50: () => {
        const n = rand(38, 64);
        const d = n - 50;
        return {
          q: `${n}²`,
          a: String(n * n),
          hint: `Left: 25 + (${d}) = ${25 + d}. Right: (${d})² = ${d * d} (2 digits) → ${n * n}.`
        };
      },
      sqNear100: () => {
        const n = rand(86, 114);
        const d = n - 100;
        return {
          q: `${n}²`,
          a: String(n * n),
          hint: `Left: ${n} + (${d}) = ${n + d}. Right: (${d})² = ${d * d} (2 digits) → ${n * n}.`
        };
      },
      mul5: () => {
        const x = rand(16, 248) * 2;
        return {
          q: `${x} × 5`,
          a: String(x * 5),
          hint: `Halve ${x} (${x / 2}) and attach 0 → ${x * 5}.`
        };
      },
      mul25: () => {
        const x = rand(6, 64) * 4;
        return {
          q: `${x} × 25`,
          a: String(x * 25),
          hint: `Divide ${x} by 4 (${x / 4}) and attach 00 → ${x * 25}.`
        };
      },
      mul125: () => {
        const x = rand(3, 32) * 8;
        return {
          q: `${x} × 125`,
          a: String(x * 125),
          hint: `Divide ${x} by 8 (${x / 8}) and attach 000 → ${x * 125}.`
        };
      },
      mul101: () => {
        const x = rand(14, 96);
        return {
          q: `${x} × 101`,
          a: String(x * 101),
          hint: `Simply repeat the 2-digit number twice: ${x}${x}.`
        };
      },
      // Level 3: Days 41-60
      div5: () => {
        const x = rand(12, 185) * 5;
        return {
          q: `${x} ÷ 5`,
          a: String(x / 5),
          hint: `Double ${x} (${x * 2}) and drop the last zero → ${x / 5}.`
        };
      },
      div25: () => {
        const x = rand(4, 48) * 25;
        return {
          q: `${x} ÷ 25`,
          a: String(x / 25),
          hint: `Multiply ${x} by 4 (${x * 4}) and divide by 100 → ${x / 25}.`
        };
      },
      div9Exact: () => {
        const q = rand(12, 88);
        const x = q * 9;
        return {
          q: `${x} ÷ 9`,
          a: String(q),
          hint: `Nikhilam division by 9: accumulate digits left-to-right → ${q}.`
        };
      },
      divNikhilam: () => {
        const q = rand(12, 45);
        const d = pick([8, 9, 98, 99]);
        const x = q * d;
        return {
          q: `${x} ÷ ${d}`,
          a: String(q),
          hint: `Use base complement of ${d} to shift and add → ${q}.`
        };
      },
      divParavartya: () => {
        const d = pick([11, 12, 13]);
        const q = rand(12, 45);
        return {
          q: `${q * d} ÷ ${d}`,
          a: String(q),
          hint: `Transpose flag digit (-${d - 10}) and divide left-to-right → ${q}.`
        };
      },
      sqRootPerfect: () => {
        const r = rand(12, 95);
        return {
          q: `√${r * r}`,
          a: String(r),
          hint: `Pair from right: first group gives tens (${Math.floor(r / 10)}), last digit (${(r * r) % 10}) narrows units → ${r}.`
        };
      },
      cbRootPerfect: () => {
        const r = rand(11, 55);
        return {
          q: `∛${r * r * r}`,
          a: String(r),
          hint: `Last digit uniquely fixes units (${r % 10}); drop last 3 digits and find largest cube ≤ remaining → ${r}.`
        };
      },
      cube2d: () => {
        const n = rand(11, 24);
        return {
          q: `${n}³`,
          a: String(n * n * n),
          hint: `Anurupyena ratio (a³ : a²b : ab² : b³) + double middle terms → ${n * n * n}.`
        };
      },
      duplexSq: () => {
        const n = rand(21, 79);
        const a = Math.floor(n / 10), b = n % 10;
        return {
          q: `${n}² (Duplex)`,
          a: String(n * n),
          hint: `D(${a}) | D(${a}${b}) | D(${b}) = ${a * a} | ${2 * a * b} | ${b * b} → ${n * n}.`
        };
      },
      duplexSq3d: () => {
        const n = rand(104, 235);
        return {
          q: `${n}² (3-Digit Duplex)`,
          a: String(n * n),
          hint: `Apply 5-part Duplex: D(a), D(ab), D(abc), D(bc), D(c) → ${n * n}.`
        };
      },
      fracAdd: () => {
        const a = rand(1, 5), b = rand(2, 7), c = rand(1, 5), d = rand(2, 7);
        const num = a * d + b * c, den = b * d;
        const g = gcd(num, den);
        return {
          q: `${a}/${b} + ${c}/${d} (reduced)`,
          a: `${num / g}/${den / g}`,
          hint: `Cross-multiply numerator: (${a}×${d} + ${b}×${c})=${num}, denominator: ${b}×${d}=${den}. Reduce → ${num / g}/${den / g}.`
        };
      },
      pctFast: () => {
        const pct = pick([5, 10, 15, 20, 25, 50]);
        const base = rand(4, 40) * 20;
        return {
          q: `${pct}% of ${base}`,
          a: String((pct * base) / 100),
          hint: `Use 10% (${base / 10}) as anchor to build ${pct}% → ${(pct * base) / 100}.`
        };
      },
      pctSymmetry: () => {
        const pct = pick([12, 16, 24, 36, 48, 64, 72]);
        const base = pick([25, 50]);
        return {
          q: `${pct}% of ${base}`,
          a: String((pct * base) / 100),
          hint: `Flip it! ${pct}% of ${base} = ${base}% of ${pct} → ${(pct * base) / 100}.`
        };
      },
      divBy11Check: () => {
        const q = rand(12, 85);
        return {
          q: `${q * 11} ÷ 11`,
          a: String(q),
          hint: `Reverse the ×11 rule from left to right → ${q}.`
        };
      },
      avgFast: () => {
        const base = rand(20, 80);
        const d1 = rand(-6, 6), d2 = rand(-6, 6);
        const a = base + d1, b = base + d2, c = base - d1 - d2;
        return {
          q: `Avg of ${a}, ${b}, ${c}`,
          a: String(base),
          hint: `Pick assumed mean ${base}; deviations (${d1}, ${d2}, ${-d1 - d2}) sum to 0 → ${base}.`
        };
      },
      algebraLinear: () => {
        const x = rand(2, 14), a = rand(2, 6), b = rand(3, 15);
        const rhs = a * x + b;
        return {
          q: `Solve: ${a}x + ${b} = ${rhs}`,
          a: String(x),
          hint: `Transpose +${b} to −${b}: ${rhs}−${b}=${a * x}, divide by ${a} → ${x}.`
        };
      },
      pythagorean: () => {
        const k = rand(1, 8);
        const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        return {
          q: `√(${(a * k) ** 2} + ${(b * k) ** 2})`,
          a: String(c * k),
          hint: `Recognize scaled (${a}-${b}-${c}) triple × ${k} → ${c * k}.`
        };
      },
      mixedDrill: () => {
        const fn = pick([G.mul11_2d, G.sqEnd5, G.nikhilam100Below, G.sqNear50, G.mul25, G.sqRootPerfect, G.cbRootPerfect, G.pctFast]);
        return fn();
      }
    };

    // Complete 60-Day Structured Curriculum
    const CURRICULUM = [
      // LEVEL 1: Days 1–20 (Foundation & Speed Basics)
      { day: 1, level: 1, title: "Complements of 100", sutra: "Nikhilam Navatashcaramam Dashatah", meaning: "All from 9 and the last from 10", steps: ["Subtract the tens digit from 9.", "Subtract the units digit from 10.", "Combine both digits for the instant complement."], example: { p: "100 − 37", s: "9 − 3 = 6, 10 − 7 = 3", a: "63" }, gen: G.comp100 },
      { day: 2, level: 1, title: "Complements of 1,000", sutra: "Nikhilam Navatashcaramam Dashatah", meaning: "All from 9 and the last from 10", steps: ["Subtract the hundreds and tens digits from 9.", "Subtract the units digit from 10.", "Write the three digits left-to-right."], example: { p: "1000 − 468", s: "9−4=5, 9−6=3, 10−8=2", a: "532" }, gen: G.comp1000 },
      { day: 3, level: 1, title: "Complements of 10,000", sutra: "Nikhilam Navatashcaramam Dashatah", meaning: "All from 9 and the last from 10", steps: ["Subtract the first three digits from 9.", "Subtract the final digit from 10.", "Read out the 4-digit complement effortlessly."], example: { p: "10000 − 2746", s: "9−2=7, 9−7=2, 9−4=5, 10−6=4", a: "7254" }, gen: G.comp10000 },
      { day: 4, level: 1, title: "Subtracting from Multiples of 100", sutra: "Ekanyunena Purvena", meaning: "By one less than the previous", steps: ["Reduce the hundreds digit of the base by 1.", "Apply All from 9, Last from 10 to the subtracted number.", "Join both parts together."], example: { p: "500 − 64", s: "5−1=4 | Complement of 64 is 36", a: "436" }, gen: G.subBase },
      { day: 5, level: 1, title: "Left-to-Right 2-Digit Addition", sutra: "Sankalana-Vyavakalanabhyam", meaning: "By addition and by subtraction", steps: ["Add the tens digits first.", "Add the ones digits next.", "Combine both mental totals."], example: { p: "67 + 48", s: "60+40=100, 7+8=15 → 100+15", a: "115" }, gen: G.leftAdd2 },
      { day: 6, level: 1, title: "Left-to-Right 3-Digit Addition", sutra: "Sankalana-Vyavakalanabhyam", meaning: "By addition and by subtraction", steps: ["Add hundreds first to anchor the size.", "Add tens to the running total.", "Finish by adding the ones."], example: { p: "345 + 238", s: "345+200=545 → +30=575 → +8", a: "583" }, gen: G.leftAdd3 },
      { day: 7, level: 1, title: "Fast Left-to-Right Subtraction", sutra: "Sankalana-Vyavakalanabhyam", meaning: "By addition and by subtraction", steps: ["Subtract the tens place first.", "Then subtract the ones place from the result.", "Avoid slow right-to-left borrowing."], example: { p: "84 − 37", s: "84 − 30 = 54, then 54 − 7", a: "47" }, gen: G.leftSub2 },
      { day: 8, level: 1, title: "Rounding & Adjusting Subtraction", sutra: "Vinculum (Bar Numbers)", meaning: "Convert awkward digits into easy round numbers", steps: ["Round the subtracted number up to the nearest 10.", "Subtract the clean round number.", "Add back the small rounding difference."], example: { p: "524 − 198", s: "524 − 200 = 324, then + 2", a: "326" }, gen: G.vinculumSub },
      { day: 9, level: 1, title: "Instant Multiply by 11 (2-Digit)", sutra: "Antyayoreva", meaning: "Only the last terms", steps: ["Separate the two digits of the number.", "Add them together and place the sum in the middle.", "If the sum is ≥ 10, carry 1 to the left digit."], example: { p: "54 × 11", s: "5 | (5+4) | 4 → 5 | 9 | 4", a: "594" }, gen: G.mul11_2d },
      { day: 10, level: 1, title: "Instant Multiply by 11 (3-Digit)", sutra: "Antyayoreva", meaning: "Only the last terms", steps: ["Keep the last digit on the right.", "Add consecutive pairs of digits moving right-to-left.", "Keep the first digit (plus any carry) on the left."], example: { p: "243 × 11", s: "2 | 2+4 | 4+3 | 3 → 2673", a: "2673" }, gen: G.mul11_3d },
      { day: 11, level: 1, title: "Mental Multiply by 12", sutra: "Sopanantyadvayamantyam", meaning: "The ultimate and twice the penultimate", steps: ["Multiply the number by 10 (attach a zero).", "Double the original number.", "Add both results together."], example: { p: "34 × 12", s: "340 + 68", a: "408" }, gen: G.mul12 },
      { day: 12, level: 1, title: "Mental Multiply by 9", sutra: "Ekanyunena Purvena", meaning: "By one less than the previous", steps: ["Multiply the number by 10.", "Subtract the original number once.", "Read the clean mental answer."], example: { p: "46 × 9", s: "460 − 46", a: "414" }, gen: G.mul9 },
      { day: 13, level: 1, title: "Instant Multiply by 99", sutra: "Ekanyunena Purvena", meaning: "By one less than the previous", steps: ["Left part: subtract 1 from the number.", "Right part: take its complement from 100.", "Combine both 2-digit parts."], example: { p: "47 × 99", s: "47−1=46 | 100−47=53", a: "4653" }, gen: G.mul99 },
      { day: 14, level: 1, title: "Squaring Numbers Ending in 5", sutra: "Ekadhikena Purvena", meaning: "By one more than the previous one", steps: ["Take the digit(s) before 5 and multiply by the next integer.", "Attach 25 to the end of that product.", "Works for any number ending in 5!"], example: { p: "85²", s: "8 × 9 = 72, attach 25", a: "7225" }, gen: G.sqEnd5 },
      { day: 15, level: 1, title: "Instant Multiply by 999", sutra: "Ekanyunena Purvena", meaning: "By one less than the previous", steps: ["Left part: subtract 1 from the 3-digit number.", "Right part: take its complement from 1000.", "Join both parts for a 6-digit product in 3 seconds."], example: { p: "342 × 999", s: "341 | 1000−342=658", a: "341658" }, gen: G.mul999 },
      { day: 16, level: 1, title: "Digital Roots (Casting Out 9s)", sutra: "Beejank", meaning: "Seed number for instant answer verification", steps: ["Ignore any 9s or digit pairs that sum to 9.", "Sum the remaining digits.", "Repeat until a single digit (1–9) remains."], example: { p: "Digital Root of 4795", s: "Drop 9; 4+5=9 (drop); 7 remains", a: "7" }, gen: G.digRoot },
      { day: 17, level: 1, title: "Rapid Doubling (×4 and ×8)", sutra: "Anurupyena", meaning: "Proportionately", steps: ["For ×4, double the number twice.", "For ×8, double the number three times.", "Keep each intermediate double clean."], example: { p: "36 × 4", s: "36 → 72 → 144", a: "144" }, gen: G.doubling },
      { day: 18, level: 1, title: "Rapid Halving (÷2 and ÷4)", sutra: "Anurupyena", meaning: "Proportionately", steps: ["For ÷2, halve from left to right.", "For ÷4, halve the number twice.", "Ideal for simplifying fractions and ratios."], example: { p: "148 ÷ 4", s: "148 → 74 → 37", a: "37" }, gen: G.halving },
      { day: 19, level: 1, title: "Mental Multiply by 15", sutra: "Anurupyena", meaning: "Proportionately", steps: ["Take half of the even number.", "Add that half to the original number.", "Multiply the result by 10."], example: { p: "44 × 15", s: "44 + 22 = 66, ×10", a: "660" }, gen: G.mul15 },
      { day: 20, level: 1, title: "Level 1 Speed Checkpoint", sutra: "Foundation Synthesis", meaning: "Combining complements, ×11, ×99 & squares of 5", steps: ["Identify the pattern in the question immediately.", "Apply the matching Level 1 sutra mentally.", "Aim for ≥18/20 to earn your Gold Medal."], example: { p: "65²", s: "6×7 = 42, attach 25", a: "4225" }, gen: () => pick([G.comp100, G.mul11_2d, G.mul99, G.sqEnd5, G.leftAdd2])() },

      // LEVEL 2: Days 21–40 (Lightning Multiplication & Squaring)
      { day: 21, level: 2, title: "Base 10 Multiplication (Teens)", sutra: "Nikhilam", meaning: "Base method near 10", steps: ["Find how much each number is above 10.", "Cross-add one number with the other's surplus (tens).", "Multiply the two surpluses and add to the tens."], example: { p: "14 × 13", s: "(14+3)=17 tens (170) + (4×3=12)", a: "182" }, gen: G.nikhilam10 },
      { day: 22, level: 2, title: "Base 100 Multiplication (Below)", sutra: "Nikhilam", meaning: "Base method below 100", steps: ["Find each number's deficit from 100.", "Left part: cross-subtract one deficit from the other number.", "Right part: multiply both deficits (2 digits)."], example: { p: "96 × 94", s: "Deficits -4, -6 → (96−6)=90 | 4×6=24", a: "9024" }, gen: G.nikhilam100Below },
      { day: 23, level: 2, title: "Base 100 Multiplication (Above)", sutra: "Nikhilam", meaning: "Base method above 100", steps: ["Find each number's surplus above 100.", "Left part: cross-add one surplus to the other number.", "Right part: multiply both surpluses (2 digits)."], example: { p: "106 × 108", s: "Surplus +6, +8 → (106+8)=114 | 6×8=48", a: "11448" }, gen: G.nikhilam100Above },
      { day: 24, level: 2, title: "Base 100 Mixed (Above & Below)", sutra: "Nikhilam", meaning: "One above and one below 100", steps: ["Find the +surplus and −deficit from 100.", "Cross-add to get the hundreds part.", "Subtract the product of surplus and deficit."], example: { p: "104 × 97", s: "(104−3)=101 hundreds (10100) − (4×3=12)", a: "10088" }, gen: G.nikhilam100Mixed },
      { day: 25, level: 2, title: "Base 1,000 Multiplication", sutra: "Nikhilam", meaning: "Base method near 1,000", steps: ["Find deficits from 1,000.", "Left part: cross-subtract.", "Right part: multiply deficits as a 3-digit block."], example: { p: "996 × 992", s: "Deficits -4, -8 → 988 | 032", a: "988032" }, gen: G.nikhilam1000 },
      { day: 26, level: 2, title: "Sub-Base 50 Multiplication", sutra: "Anurupyena", meaning: "Proportional base (50 = 100 ÷ 2)", steps: ["Find deviations from 50.", "Cross-add and halve the result (since 50 is half of 100).", "Add the product of deviations."], example: { p: "54 × 52", s: "Half of (54+2)=28 hundreds + (4×2=8)", a: "2808" }, gen: G.subBase50 },
      { day: 27, level: 2, title: "Sub-Base 200 Multiplication", sutra: "Anurupyena", meaning: "Proportional base (200 = 100 × 2)", steps: ["Find deviations from 200.", "Cross-add and double the result (hundreds).", "Add the product of deviations."], example: { p: "204 × 203", s: "Double (204+3)=414 hundreds + 12", a: "41412" }, gen: G.subBase200 },
      { day: 28, level: 2, title: "Same Tens, Units Sum to 10", sutra: "Ekadhikena Purvena", meaning: "By one more than the previous", steps: ["Multiply the tens digit by (tens + 1).", "Multiply the two units digits (pad to 2 digits).", "Join both parts together."], example: { p: "73 × 77", s: "7×8=56 | 3×7=21", a: "5621" }, gen: G.sameTensSum10 },
      { day: 29, level: 2, title: "Same Units, Tens Sum to 10", sutra: "Antyayordashake'pi", meaning: "Complementary tens with identical units", steps: ["Left part: multiply tens digits and add the common units digit.", "Right part: square the common units digit (2 digits).", "Join both parts."], example: { p: "36 × 76", s: "(3×7)+6=27 | 6²=36", a: "2736" }, gen: G.sameUnitsSum10 },
      { day: 30, level: 2, title: "Urdhva Tiryagbhyam (2×2 Intro)", sutra: "Urdhva Tiryagbhyam", meaning: "Vertically and Crosswise", steps: ["Right: multiply units vertically.", "Middle: cross-multiply and add both products.", "Left: multiply tens vertically (carry as needed)."], example: { p: "23 × 14", s: "2×1=2 | (2×4+3×1)=11 | 3×4=12 → 322", a: "322" }, gen: G.urdhva2x2Easy },
      { day: 31, level: 2, title: "Urdhva Tiryagbhyam (2×2 Pro)", sutra: "Urdhva Tiryagbhyam", meaning: "Vertically and Crosswise with Carries", steps: ["Work right-to-left: Units, Cross-sum, Tens.", "Keep 1 digit at each step and carry the tens forward.", "Write the complete 4-digit answer in one line."], example: { p: "67 × 48", s: "7×8=56(6,c5) → 48+28+5=81(1,c8) → 24+8=32", a: "3216" }, gen: G.urdhva2x2Hard },
      { day: 32, level: 2, title: "Criss-Cross 3×2 Multiplication", sutra: "Urdhva Tiryagbhyam", meaning: "Vertically and Crosswise", steps: ["Pad the 2-digit number with a leading 0.", "Slide the 2-digit multiplier across the 3-digit number.", "Carry neatly at each column."], example: { p: "213 × 24", s: "Slide 24 across 213 right-to-left", a: "5112" }, gen: G.urdhva3x2 },
      { day: 33, level: 2, title: "Criss-Cross 3×3 Multiplication", sutra: "Urdhva Tiryagbhyam", meaning: "5-Step Star Pattern", steps: ["Follow the 5 symmetric steps: I, X, *, X, I.", "Sum the products at each step and carry forward.", "Compute 3×3 products on a single line."], example: { p: "123 × 212", s: "I:6, X:7, *:10, X:5, I:2 → 26076", a: "26076" }, gen: G.urdhva3x3 },
      { day: 34, level: 2, title: "Squaring Numbers Near 50", sutra: "Yavadunam", meaning: "Whatever the extent of its deficiency", steps: ["Find difference d = n − 50.", "Left part: 25 + d.", "Right part: d² (written as 2 digits)."], example: { p: "57²", s: "d=+7 → 25+7=32 | 7²=49", a: "3249" }, gen: G.sqNear50 },
      { day: 35, level: 2, title: "Squaring Numbers Near 100", sutra: "Yavadunam", meaning: "Whatever the extent of its deficiency", steps: ["Find difference d = n − 100.", "Left part: n + d.", "Right part: d² (written as 2 digits)."], example: { p: "94²", s: "d=-6 → 94−6=88 | (-6)²=36", a: "8836" }, gen: G.sqNear100 },
      { day: 36, level: 2, title: "Instant Multiply by 5", sutra: "Anurupyena", meaning: "5 = 10 ÷ 2", steps: ["Halve the number mentally.", "Multiply by 10 (attach a zero).", "Done in under 2 seconds."], example: { p: "86 × 5", s: "Half of 86 = 43 → attach 0", a: "430" }, gen: G.mul5 },
      { day: 37, level: 2, title: "Instant Multiply by 25", sutra: "Anurupyena", meaning: "25 = 100 ÷ 4", steps: ["Divide the number by 4 (halve twice).", "Attach 00 to the result.", "Zero long multiplication needed."], example: { p: "48 × 25", s: "48 ÷ 4 = 12 → attach 00", a: "1200" }, gen: G.mul25 },
      { day: 38, level: 2, title: "Instant Multiply by 125", sutra: "Anurupyena", meaning: "125 = 1000 ÷ 8", steps: ["Divide the number by 8 (halve 3 times).", "Attach 000 to the result.", "Instant 4-digit and 5-digit answers."], example: { p: "64 × 125", s: "64 ÷ 8 = 8 → attach 000", a: "8000" }, gen: G.mul125 },
      { day: 39, level: 2, title: "Instant Multiply by 101", sutra: "Anurupyena", meaning: "Echo pattern", steps: ["Take any 2-digit number.", "Write it twice side-by-side.", "Because n × (100 + 1) = 100n + n."], example: { p: "74 × 101", s: "Echo 74 twice", a: "7474" }, gen: G.mul101 },
      { day: 40, level: 2, title: "Level 2 Speed Checkpoint", sutra: "Multiplication Mastery", meaning: "Base, Criss-Cross & Squaring Sprint", steps: ["Spot whether Base, Same-Tens, or Criss-Cross fits best.", "Execute in one mental line.", "Score ≥18/20 for your Level 2 Gold Medal."], example: { p: "97 × 95", s: "Deficits -3,-5 → 92 | 15", a: "9215" }, gen: () => pick([G.nikhilam100Below, G.sameTensSum10, G.sqNear50, G.mul25, G.urdhva2x2Easy])() },

      // LEVEL 3: Days 41–60 (Grandmaster Mental Math)
      { day: 41, level: 3, title: "Instant Division by 5", sutra: "Anurupyena", meaning: "÷5 is ×2 then ÷10", steps: ["Double the dividend mentally.", "Shift the decimal 1 place left (drop trailing 0).", "Fastest way to divide by 5."], example: { p: "235 ÷ 5", s: "235 × 2 = 470 → drop 0", a: "47" }, gen: G.div5 },
      { day: 42, level: 3, title: "Instant Division by 25", sutra: "Anurupyena", meaning: "÷25 is ×4 then ÷100", steps: ["Multiply the dividend by 4 (double twice).", "Divide by 100 (drop last two zeros).", "Effortless mental division."], example: { p: "625 ÷ 25", s: "625 × 4 = 2500 → ÷100", a: "25" }, gen: G.div25 },
      { day: 43, level: 3, title: "Nikhilam Division by 9", sutra: "Nikhilam", meaning: "Division by base complement", steps: ["Bring down the first digit as the first quotient digit.", "Add the next digit to get the next quotient digit.", "Adjust if the final remainder equals 9."], example: { p: "216 ÷ 9", s: "2 | 2+1=3 | 3+6=9 (+1 carry) → 24", a: "24" }, gen: G.div9Exact },
      { day: 44, level: 3, title: "Nikhilam Base Division", sutra: "Nikhilam", meaning: "Dividing by numbers just below 10 or 100", steps: ["Find the complement of the divisor from 10 or 100.", "Multiply quotient digits by the complement and add.", "Convert long division into simple addition."], example: { p: "1188 ÷ 99", s: "11 | 88+11=99 → 11+1 = 12", a: "12" }, gen: G.divNikhilam },
      { day: 45, level: 3, title: "Paravartya Division (11, 12, 13)", sutra: "Paravartya Yojayet", meaning: "Transpose and Apply", steps: ["Take the units digit of the divisor and negate it.", "Bring down the leading digit, multiply by the negated flag, and add.", "Continue left-to-right to read the quotient."], example: { p: "288 ÷ 12", s: "Flag -2: 2 | 8−4=4 | 8−8=0 → 24", a: "24" }, gen: G.divParavartya },
      { day: 46, level: 3, title: "Instant Division by 11", sutra: "Paravartya Yojayet", meaning: "Reverse of ×11", steps: ["Bring down the first digit.", "Subtract it from the next digit to get the next quotient digit.", "Repeat across the number."], example: { p: "374 ÷ 11", s: "3 | 7−3=4 | 4−4=0 → 34", a: "34" }, gen: G.divBy11Check },
      { day: 47, level: 3, title: "Perfect Square Roots by Sight", sutra: "Vilokanam", meaning: "By mere observation", steps: ["Split the last 2 digits from the rest.", "Find the largest square ≤ the left group (tens digit).", "Use the last digit to pick between the 2 unit candidates."], example: { p: "√5776", s: "Left 57 → 7 (7²=49). 7×8=56 < 57 → pick larger (6)", a: "76" }, gen: G.sqRootPerfect },
      { day: 48, level: 3, title: "Perfect Cube Roots in 3 Seconds", sutra: "Vilokanam", meaning: "By mere observation", steps: ["Last digit uniquely maps to units (2↔8, 3↔7, others same).", "Drop the last 3 digits.", "Find the largest cube ≤ the remaining number (tens digit)."], example: { p: "∛19683", s: "Ends in 3 → units 7. Left 19 → 2³=8 ≤ 19", a: "27" }, gen: G.cbRootPerfect },
      { day: 49, level: 3, title: "Cubing 2-Digit Numbers", sutra: "Anurupyena", meaning: "Geometric progression ratio", steps: ["Write 4 terms: a³, a²b, ab², b³.", "Double the two middle terms and add underneath.", "Carry right-to-left to get the exact cube."], example: { p: "12³", s: "1 | 2 | 4 | 8 + (0 | 4 | 8 | 0) → 1728", a: "1728" }, gen: G.cube2d },
      { day: 50, level: 3, title: "Duplex Method for Any 2-Digit Square", sutra: "Dvandva Yoga", meaning: "Duplex (D(a)=a², D(ab)=2ab)", steps: ["Compute D(a) = a².", "Compute middle D(ab) = 2ab.", "Compute right D(b) = b², then carry right-to-left."], example: { p: "43²", s: "4²=16 | 2×4×3=24 | 3²=9 → 1849", a: "1849" }, gen: G.duplexSq },
      { day: 51, level: 3, title: "Duplex Method for 3-Digit Squares", sutra: "Dvandva Yoga", meaning: "5-Part Duplex Pattern", steps: ["Compute D(a), D(ab), D(abc)=2ac+b², D(bc), D(c).", "Keep single digits and carry right-to-left.", "Square 3-digit numbers without scratch paper."], example: { p: "123²", s: "1 | 4 | 10 | 12 | 9 → 15129", a: "15129" }, gen: G.duplexSq3d },
      { day: 52, level: 3, title: "Criss-Cross Fraction Addition", sutra: "Urdhva Tiryagbhyam", meaning: "Vertically and Crosswise for Fractions", steps: ["Numerator: cross-multiply and add (ad + bc).", "Denominator: multiply denominators (bd).", "Reduce to lowest terms."], example: { p: "2/3 + 1/4", s: "(2×4 + 3×1) / (3×4) = 11/12", a: "11/12" }, gen: G.fracAdd },
      { day: 53, level: 3, title: "Anchor Percentages (5%, 10%, 15%, 25%)", sutra: "Anurupyena", meaning: "Proportional scaling", steps: ["Find 10% by shifting the decimal left 1 place.", "Halve 10% for 5%; combine for 15% or 20%.", "Halve twice for 25%."], example: { p: "15% of 240", s: "10% = 24, 5% = 12 → 24 + 12", a: "36" }, gen: G.pctFast },
      { day: 54, level: 3, title: "Percentage Symmetry Flip", sutra: "Paravartya Yojayet", meaning: "A% of B equals B% of A", steps: ["Check if flipping the percentage makes it simpler.", "Convert 50% to ÷2 and 25% to ÷4.", "Solve instantly in your head."], example: { p: "36% of 25", s: "Flip to 25% of 36 = 36 ÷ 4", a: "9" }, gen: G.pctSymmetry },
      { day: 55, level: 3, title: "Mental Averages via Assumed Mean", sutra: "Shunyam Samyasamuccaye", meaning: "Deviations balance to zero", steps: ["Pick a clean central number as your assumed mean.", "Find each value's +/- deviation from that mean.", "Add the average deviation to your assumed mean."], example: { p: "Avg of 47, 52, 51", s: "Assume 50: (-3 + 2 + 1) = 0 → 50", a: "50" }, gen: G.avgFast },
      { day: 56, level: 3, title: "Fast Linear Equations", sutra: "Paravartya Yojayet", meaning: "Transpose and Apply", steps: ["Move the constant to the right with opposite sign.", "Subtract mentally.", "Divide by the coefficient of x."], example: { p: "4x + 7 = 35", s: "35 − 7 = 28, 28 ÷ 4", a: "7" }, gen: G.algebraLinear },
      { day: 57, level: 3, title: "Pythagorean Triples by Sight", sutra: "Vilokanam", meaning: "Instant geometric recognition", steps: ["Memorize base triples: (3,4,5), (5,12,13), (8,15,17).", "Spot the common scale factor k.", "Multiply the hypotenuse by k."], example: { p: "√(9² + 12²)", s: "3×(3,4,5) → 3×5", a: "15" }, gen: G.pythagorean },
      { day: 58, level: 3, title: "Competitive Exam Speed Drill I", sutra: "Mixed Sutras", meaning: "Rapid pattern switching", steps: ["Identify the fastest sutra for each problem.", "Keep your pace under 5 seconds per question.", "Use hints only if stuck."], example: { p: "85²", s: "8×9=72, attach 25", a: "7225" }, gen: G.mixedDrill },
      { day: 59, level: 3, title: "Competitive Exam Speed Drill II", sutra: "Mixed Sutras", meaning: "High-accuracy mental stamina", steps: ["Combine multiplication, squares, roots, and percentages.", "Trust your mental visualization.", "Aim for 19/20 or 20/20."], example: { p: "∛27000", s: "Ends in 0, 3³=27", a: "30" }, gen: G.mixedDrill },
      { day: 60, level: 3, title: "Day 60 Grandmaster Final Exam", sutra: "Complete 16-Sutra Mastery", meaning: "Your graduation speed challenge", steps: ["Complete all 20 mixed grandmaster questions.", "Beat your personal best time.", "Claim your final Day 60 Gold Medal!"], example: { p: "98 × 97", s: "Deficits -2,-3 → 95 | 06", a: "9506" }, gen: G.mixedDrill }
    ];

    return CURRICULUM;
  }
  const VEDIC_14 = load14();
  const VEDIC_60 = load60();

function sprintAnswer(raw) {
  const text = String(raw == null ? "" : raw).trim();
  if (text.indexOf("/") !== -1) return text;
  const num = Number(text);
  return Number.isFinite(num) ? num : text;
}

function vedicFusionDay(src, dayNum, month) {
  const ex = src.example || { p: src.title, s: src.meaning, a: "" };
  const steps = src.steps || [];
  const worked = { q: String(ex.p), steps: [String(ex.s)], ans: String(ex.a) };
  const extras = [];
  for (let i = 0; i < 2; i++) {
    try {
      const card = src.gen();
      extras.push({ q: String(card.q), steps: [String(card.hint || "")], ans: String(card.a) });
    } catch (err) {
      extras.push(worked);
    }
  }
  return {
    day: dayNum,
    month: month,
    courseId: src.courseId,
    title: src.title,
    subtitle: src.sutra,
    sutra: src.sutra,
    sutraMeaning: src.meaning,
    hookTitle: src.title,
    concept: steps.join(" "),
    goldenRule: src.sutra + ": " + src.meaning,
    visualSteps: [
      { label: "Problem", val: String(ex.p), desc: src.sutra },
      { label: "The trick", val: String(ex.s), desc: steps.slice(0, Math.max(1, steps.length - 1)).join(" ") },
      { label: "Answer", val: String(ex.a), desc: steps[steps.length - 1] || src.meaning }
    ],
    examples: [worked].concat(extras),
    warmup: {
      q: /[=?]/.test(String(ex.p)) ? String(ex.p) : String(ex.p) + " = ?",
      ans: sprintAnswer(ex.a),
      hint: String(ex.s)
    },
    generateCard: function () {
      const card = src.gen();
      const q = String(card.q);
      return {
        q: /[=?]/.test(q) ? q : q + " = ?",
        ans: sprintAnswer(card.a),
        hint: card.hint || ""
      };
    }
  };
}

function vedicDayModule(courseId, dayNum) {
  const list = courseId === "vedic14" ? VEDIC_14 : VEDIC_60;
  const index = Math.max(0, Math.min(list.length - 1, Number(dayNum) - 1));
  const src = list[index];
  const month = courseId === "vedic14" ? (src.week || (index < 7 ? 1 : 2)) : (src.level || 1);
  return vedicFusionDay(src, index + 1, month);
}

if (typeof window !== "undefined") window.vedicDayModule = vedicDayModule;

})();
