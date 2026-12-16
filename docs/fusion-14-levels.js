/**
 * 14-day Fusion sprint: Turbo and Grandmaster.
 * Novice stays on the original fusion14 day map in maths-aflatoon.html.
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
  function pack(courseId, dayNum, spec) {
    return {
      day: dayNum,
      month: dayNum <= 7 ? 1 : 2,
      courseId: courseId,
      title: spec.title,
      subtitle: spec.line,
      hookTitle: spec.title,
      concept: spec.concept,
      goldenRule: spec.rule,
      visualSteps: spec.steps,
      examples: spec.examples,
      warmup: spec.warmup,
      planLine: spec.line,
      generateCard: function () { return spec.gen(); }
    };
  }
  function step(label, val, desc) {
    return { label: label, val: val, desc: desc };
  }
  function ex(q, steps, ans) {
    return { q: q, steps: steps, ans: String(ans) };
  }

  function turboDays() {
    return [
      {
        title: "Left-to-Right Addition",
        line: "Add the hundreds and tens first, then sweep up the ones",
        rule: "Hundreds first, then tens, then ones. Keep a running total.",
        concept: "Start at the left. Add the hundreds, hold that total, add the tens, then sweep the ones on top. You never borrow your way back from the right.",
        steps: [
          step("Problem", "348 + 276", "Add from the left"),
          step("Hundreds and tens", "300 + 200 = 500, then 40 + 70 = 110", "500 + 110 = 610"),
          step("Ones", "8 + 6 = 14", "610 + 14 = 624")
        ],
        examples: [
          ex("348 + 276", ["500 + 110 = 610", "610 + 14 = 624"], 624),
          ex("560 + 185", ["600 + 140 = 740", "740 + 5 = 745"], 745),
          ex("427 + 358", ["700 + 70 = 770", "770 + 15 = 785"], 785)
        ],
        warmup: { q: "348 + 276 = ?", ans: 624, hint: "500, then 110, then 14." },
        gen: function () {
          const a = ri(120, 780);
          const b = ri(110, 680);
          return card(a + " + " + b + " = ?", a + b, "Add hundreds, then tens, then ones.");
        }
      },
      {
        title: "Counting-Up Subtraction",
        line: "Jump to the next clean ten or hundred instead of borrowing",
        rule: "From the smaller number, hop to the next ten or hundred, then hop up to the bigger number.",
        concept: "Subtracting by counting up avoids borrowing. Jump from the smaller number to a clean ten or hundred, then jump the rest of the way.",
        steps: [
          step("Problem", "500 − 180", "Count up from 180"),
          step("Hop to 200", "180 + 20 = 200", "First hop is 20"),
          step("Hop to 500", "200 + 300 = 500", "20 + 300 = 320")
        ],
        examples: [
          ex("500 − 180", ["180 to 200 is 20", "200 to 500 is 300"], 320),
          ex("300 − 85", ["85 to 100 is 15", "100 to 300 is 200"], 215),
          ex("70 − 46", ["46 to 50 is 4", "50 to 70 is 20"], 24)
        ],
        warmup: { q: "500 − 180 = ?", ans: 320, hint: "20 up to 200, then 300 more." },
        gen: function () {
          const top = pick([100, 200, 300, 400, 500, 600, 700, 800]);
          const below = ri(15, Math.min(89, top - 20));
          const sub = top - below > 100 ? ri(Math.floor(top * 0.3), top - 12) : below;
          const start = sub;
          const ans = top - start;
          return card(top + " − " + start + " = ?", ans, "Jump from " + start + " to the next clean ten or hundred, then up to " + top + ".");
        }
      },
      {
        title: "Add & Subtract Near-100s",
        line: "Jump by 100 or 200, then adjust by the small gap",
        rule: "99 is 100 − 1. 98 is 100 − 2. 201 is 200 + 1. Jump, then fix the gap.",
        concept: "Numbers hugging 100 or 200 are easier as a round jump plus a tiny correction. Add 100 and give 1 back for 99. Subtract 200 and put 2 back for 198.",
        steps: [
          step("Problem", "456 + 99", "99 is 1 less than 100"),
          step("Jump", "456 + 100 = 556", "Overshot by 1"),
          step("Adjust", "556 − 1 = 555", "Give the extra 1 back")
        ],
        examples: [
          ex("456 + 99", ["456 + 100 − 1"], 555),
          ex("730 − 198", ["730 − 200 + 2"], 532),
          ex("250 + 202", ["250 + 200 + 2"], 452)
        ],
        warmup: { q: "456 + 99 = ?", ans: 555, hint: "Add 100, then take 1 away." },
        gen: function () {
          const jump = pick([
            { gap: 99, sign: 1, fix: -1, say: "Add 100, then take 1" },
            { gap: 98, sign: 1, fix: -2, say: "Add 100, then take 2" },
            { gap: 101, sign: 1, fix: 1, say: "Add 100, then add 1" },
            { gap: 199, sign: 1, fix: -1, say: "Add 200, then take 1" },
            { gap: 198, sign: -1, fix: 2, say: "Subtract 200, then add 2" },
            { gap: 201, sign: -1, fix: -1, say: "Subtract 200, then take 1" }
          ]);
          const n = jump.sign === 1 ? ri(150, 860) : ri(jump.gap + 40, 960);
          const ans = jump.sign === 1 ? n + jump.gap : n - jump.gap;
          const op = jump.sign === 1 ? " + " : " − ";
          return card(n + op + jump.gap + " = ?", ans, jump.say + ".");
        }
      },
      {
        title: "Double & Halve Multiplication",
        line: "Double one side and halve the other to make an easy zero",
        rule: "Halve the even number and double the other. Keep going until you see a friendly ten or hundred.",
        concept: "The product stays the same if you halve one factor and double the other. Push the even number down until the other side grows a zero.",
        steps: [
          step("Problem", "16 × 25", "16 is even"),
          step("Halve and double", "8 × 50", "Then 4 × 100"),
          step("Answer", "400", "16 × 25 = 400")
        ],
        examples: [
          ex("16 × 25", ["8 × 50", "4 × 100"], 400),
          ex("12 × 15", ["6 × 30"], 180),
          ex("24 × 50", ["12 × 100"], 1200)
        ],
        warmup: { q: "16 × 25 = ?", ans: 400, hint: "Halve 16 and double 25 until you reach 4 × 100." },
        gen: function () {
          const pairs = [[8, 15], [8, 25], [12, 15], [12, 25], [12, 35], [14, 15], [16, 15], [16, 25], [16, 35], [18, 15], [18, 50], [24, 15], [24, 25], [24, 50], [28, 25], [32, 25], [36, 25], [48, 25]];
          const pair = pick(pairs);
          return card(pair[0] + " × " + pair[1] + " = ?", pair[0] * pair[1], "Halve " + pair[0] + " and double " + pair[1] + " until a zero appears.");
        }
      },
      {
        title: "Multiply by 4 & 8",
        line: "Double twice for ×4; double three times for ×8",
        rule: "×4 = double, double. ×8 = double, double, double.",
        concept: "Four and eight are just repeated doubles. Double once to get ×2, again for ×4, and a third time for ×8.",
        steps: [
          step("Problem", "17 × 4", "Double twice"),
          step("First double", "17 × 2 = 34", "Hold 34"),
          step("Second double", "34 × 2 = 68", "17 × 4 = 68")
        ],
        examples: [
          ex("17 × 4", ["34", "68"], 68),
          ex("15 × 8", ["30", "60", "120"], 120),
          ex("26 × 4", ["52", "104"], 104)
        ],
        warmup: { q: "17 × 4 = ?", ans: 68, hint: "Double 17 is 34. Double 34 is 68." },
        gen: function () {
          const n = ri(6, 45);
          const m = pick([4, 8]);
          const hint = m === 4 ? "Double " + n + " twice." : "Double " + n + " three times.";
          return card(n + " × " + m + " = ?", n * m, hint);
        }
      },
      {
        title: "Break-Apart Multiplication",
        line: "Split 2-digit numbers into tens and ones, then add the parts",
        rule: "Tens × multiplier, plus ones × multiplier.",
        concept: "A 2-digit times a 1-digit number splits cleanly. Multiply the tens, multiply the ones, and add those two products.",
        steps: [
          step("Problem", "46 × 7", "46 is 40 + 6"),
          step("Parts", "40 × 7 = 280", "6 × 7 = 42"),
          step("Add", "280 + 42 = 322", "46 × 7 = 322")
        ],
        examples: [
          ex("46 × 7", ["280", "42"], 322),
          ex("35 × 6", ["180", "30"], 210),
          ex("28 × 4", ["80", "32"], 112)
        ],
        warmup: { q: "46 × 7 = ?", ans: 322, hint: "40 × 7 = 280 and 6 × 7 = 42." },
        gen: function () {
          const a = ri(12, 89);
          const b = ri(3, 9);
          const tens = Math.floor(a / 10) * 10;
          const ones = a % 10;
          return card(a + " × " + b + " = ?", a * b, tens + " × " + b + " plus " + ones + " × " + b + ".");
        }
      },
      {
        title: "Divisibility X-Ray",
        line: "Spot multiples of 3, 4, 6, 8, and 9 in seconds",
        rule: "3 and 9 use the digit sum. 4 uses the last two digits. 8 uses the last three. 6 needs both 2 and 3.",
        concept: "You do not have to divide the whole number. Check a small piece: the digit sum for 3 and 9, the ending for 4 and 8, and both evenness and the digit sum for 6. The practice asks for the remainder.",
        steps: [
          step("Problem", "84 ÷ 3", "Digit sum 8 + 4 = 12"),
          step("Rule for 3", "12 is a multiple of 3", "So 84 is too"),
          step("Remainder", "0", "84 ÷ 3 = 28")
        ],
        examples: [
          ex("Remainder of 84 ÷ 3", ["8 + 4 = 12, a multiple of 3"], 0),
          ex("Remainder of 75 ÷ 4", ["Last two digits 75. 76 would be 19 × 4"], 3),
          ex("Remainder of 90 ÷ 9", ["9 + 0 = 9"], 0)
        ],
        warmup: { q: "Remainder of 84 ÷ 3 = ?", ans: 0, hint: "Digit sum 12 is a multiple of 3, so the remainder is 0." },
        gen: function () {
          const d = pick([3, 4, 6, 8, 9]);
          const n = ri(24, 480);
          const ans = n % d;
          const hint = d === 3 || d === 9
            ? "Add the digits and find the remainder with " + d + "."
            : d === 6
              ? "Check the last digit for evenness, then the digit sum for 3."
              : d === 4
                ? "Look only at the last two digits."
                : "Look only at the last three digits.";
          return card("Remainder of " + n + " ÷ " + d + " = ?", ans, hint);
        }
      },
      {
        title: "Multiply by 11 (3-Digit Numbers)",
        line: "Keep the outer digits, add the neighbors in between",
        rule: "Write the first digit, add each neighboring pair, then write the last digit. Carry when a pair is 10 or more.",
        concept: "For a 3-digit number ABC × 11, the answer is A, A+B, B+C, C, with carries moving left. The outside digits stay, and each middle digit is a neighbor sum.",
        steps: [
          step("Problem", "246 × 11", "Outside digits 2 and 6"),
          step("Neighbor sums", "2 + 4 = 6, 4 + 6 = 10", "Write 0 and carry 1"),
          step("Answer", "2706", "2 | 6+1 | 0 | 6")
        ],
        examples: [
          ex("246 × 11", ["2 | 6 | 10 | 6", "Carry makes 2706"], 2706),
          ex("314 × 11", ["3 | 4 | 5 | 4"], 3454),
          ex("180 × 11", ["1 | 9 | 8 | 0"], 1980)
        ],
        warmup: { q: "246 × 11 = ?", ans: 2706, hint: "2, then 2+4, then 4+6, then 6. Carry the 10." },
        gen: function () {
          const n = ri(102, 987);
          const s = String(n);
          return card(n + " × 11 = ?", n * 11, "Keep " + s[0] + " and " + s[2] + ", and add the neighboring pairs.");
        }
      },
      {
        title: "Fast Division by 5, 25 & 50",
        line: "Double for ÷5, quadruple for ÷25, then shift the decimal",
        rule: "÷5: double, then move the decimal one place left. ÷25: quadruple, then move it two places. ÷50: double, then move it two places.",
        concept: "Dividing by 5, 25, or 50 is a short multiply plus a decimal shift. Doubling and moving the point replaces long division.",
        steps: [
          step("Problem", "140 ÷ 5", "Double first"),
          step("Double", "280", "Then shift one place"),
          step("Answer", "28", "140 ÷ 5 = 28")
        ],
        examples: [
          ex("140 ÷ 5", ["Double 140 = 280", "Shift one place"], 28),
          ex("300 ÷ 25", ["Quadruple 300 = 1200", "Shift two places"], 12),
          ex("450 ÷ 50", ["Double 450 = 900", "Shift two places"], 9)
        ],
        warmup: { q: "140 ÷ 5 = ?", ans: 28, hint: "Double 140 to get 280, then move the decimal one place left." },
        gen: function () {
          const kind = pick(["5", "25", "50"]);
          if (kind === "5") {
            const ans = ri(4, 80);
            const n = ans * 5;
            return card(n + " ÷ 5 = ?", ans, "Double " + n + ", then move the decimal one place left.");
          }
          if (kind === "25") {
            const ans = ri(2, 24);
            const n = ans * 25;
            return card(n + " ÷ 25 = ?", ans, "Quadruple " + n + ", then move the decimal two places left.");
          }
          const ans = ri(2, 18);
          const n = ans * 50;
          return card(n + " ÷ 50 = ?", ans, "Double " + n + ", then move the decimal two places left.");
        }
      },
      {
        title: "Fractions to Percentages",
        line: "Turn eighths, fifths, and quarters into instant decimals",
        rule: "1/4 = 25%, 1/5 = 20%, 1/8 = 12.5%. Multiply the unit by the top number.",
        concept: "Quarters, fifths, and eighths are memorised as percents. Find one part, then multiply by the numerator. Eighths land on a .5.",
        steps: [
          step("Problem", "3/8 as a percent", "One eighth is 12.5%"),
          step("Three parts", "12.5 × 3", "25 + 12.5"),
          step("Answer", "37.5%", "3/8 = 37.5%")
        ],
        examples: [
          ex("3/8 as a percent", ["12.5 × 3"], "37.5"),
          ex("2/5 as a percent", ["20 × 2"], "40"),
          ex("3/4 as a percent", ["25 × 3"], "75")
        ],
        warmup: { q: "3/8 as a percent = ?", ans: 37.5, hint: "One eighth is 12.5. Three of them make 37.5." },
        gen: function () {
          const bank = [
            ["1/4", 25], ["3/4", 75], ["1/5", 20], ["2/5", 40], ["3/5", 60], ["4/5", 80],
            ["1/8", 12.5], ["3/8", 37.5], ["5/8", 62.5], ["7/8", 87.5]
          ];
          const item = pick(bank);
          return card(item[0] + " as a percent = ?", item[1], item[0] + " uses quarters, fifths, or eighths.");
        }
      },
      {
        title: "Squares Near 50 (41 to 59)",
        line: "Add or subtract the gap from 25, then attach the square",
        rule: "For 50 + d, the front is 25 + d and the ending is d² as two digits.",
        concept: "Numbers from 41 to 59 sit close to 50. The gap d can be negative. Put 25 + d in front and attach d squared.",
        steps: [
          step("Problem", "47²", "47 is 3 below 50, so d = −3"),
          step("Front", "25 − 3 = 22", "Attach the square of the gap"),
          step("Answer", "2209", "3² = 09")
        ],
        examples: [
          ex("47²", ["25 − 3 = 22", "3² = 09"], 2209),
          ex("53²", ["25 + 3 = 28", "3² = 09"], 2809),
          ex("46²", ["25 − 4 = 21", "4² = 16"], 2116)
        ],
        warmup: { q: "47² = ?", ans: 2209, hint: "d = −3. Front is 22 and the ending is 09." },
        gen: function () {
          const n = ri(41, 59);
          const d = n - 50;
          const front = 25 + d;
          const end = d * d;
          return card(n + "² = ?", n * n, "Gap " + d + ". Front " + front + ", then attach " + (end < 10 ? "0" + end : String(end)) + ".");
        }
      },
      {
        title: "Difference of Squares",
        line: "Multiply neighbors like 19 × 21 using the middle square minus 1",
        rule: "(m − d)(m + d) = m² − d².",
        concept: "When two numbers are the same distance from a middle number, square the middle and subtract the square of the gap. Neighbors such as 19 and 21 are one away from 20, so the adjustment is 1.",
        steps: [
          step("Problem", "19 × 21", "Middle is 20, gap is 1"),
          step("Square the middle", "20² = 400", "Subtract 1²"),
          step("Answer", "399", "400 − 1 = 399")
        ],
        examples: [
          ex("19 × 21", ["20² − 1²"], 399),
          ex("28 × 32", ["30² − 2² = 900 − 4"], 896),
          ex("47 × 53", ["50² − 3² = 2500 − 9"], 2491)
        ],
        warmup: { q: "19 × 21 = ?", ans: 399, hint: "20² − 1 = 399." },
        gen: function () {
          const m = ri(12, 60);
          const d = pick([1, 2, 3]);
          const a = m - d;
          const b = m + d;
          return card(a + " × " + b + " = ?", a * b, m + "² − " + d + "².");
        }
      },
      {
        title: "Multiply Near 100 (Above 100)",
        line: "Add the extra over 100 to the other number, then multiply the extras",
        rule: "(100 + a)(100 + b) = 100 + a + b, then attach a × b as two digits.",
        concept: "Both numbers sit just above 100. Cross-add one extra onto the other number for the front, then multiply the two extras for the ending.",
        steps: [
          step("Problem", "104 × 107", "Extras are 4 and 7"),
          step("Front", "104 + 7 = 111", "Or 107 + 4"),
          step("Ending", "4 × 7 = 28", "11128")
        ],
        examples: [
          ex("104 × 107", ["104 + 7 = 111", "4 × 7 = 28"], 11128),
          ex("103 × 106", ["103 + 6 = 109", "3 × 6 = 18"], 10918),
          ex("108 × 102", ["108 + 2 = 110", "8 × 2 = 16"], 11016)
        ],
        warmup: { q: "104 × 107 = ?", ans: 11128, hint: "104 + 7 = 111, and 4 × 7 = 28." },
        gen: function () {
          const a = ri(1, 9);
          const b = ri(1, 9);
          const n = 100 + a;
          const m = 100 + b;
          const end = a * b;
          return card(n + " × " + m + " = ?", n * m, "Front " + (n + b) + ", then " + a + " × " + b + " = " + (end < 10 ? "0" + end : end) + ".");
        }
      },
      {
        title: "Square Any 3-Digit Number Near 100",
        line: "Step to 100, multiply the swing, and add the gap squared",
        rule: "If d is the gap from 100, n² = 100 × (n + d) + d².",
        concept: "Step from the number to 100. The swing is the same gap on the other side. Multiply that side by 100 and add the gap squared.",
        steps: [
          step("Problem", "103²", "Gap above 100 is 3"),
          step("Swing", "103 + 3 = 106", "106 × 100 = 10600"),
          step("Add the square", "3² = 9", "10609")
        ],
        examples: [
          ex("103²", ["106 × 100 + 9"], 10609),
          ex("97²", ["94 × 100 + 9"], 9409),
          ex("108²", ["116 × 100 + 64"], 11664)
        ],
        warmup: { q: "103² = ?", ans: 10609, hint: "Gap 3. 106 × 100 + 9." },
        gen: function () {
          const n = pick([101, 102, 103, 104, 105, 106, 107, 108, 109, 112, 115]);
          const d = n - 100;
          return card(n + "² = ?", n * n, "Gap " + d + ". " + (n + d) + " × 100 + " + (d * d) + ".");
        }
      }
    ];
  }

  function grandDays() {
    const days = [
      {
        title: "3-Digit Left-to-Right Subtraction",
        line: "Subtract hundreds, then tens, adjusting for negative dips",
        rule: "Subtract hundreds first. If a later place dips below zero, borrow 1 from the running total and add 10 or 100 back.",
        concept: "Take the hundreds away first so you can see the size of the answer. Then subtract the tens and ones. If a place goes negative, drop the running total by 1 and continue from the extra 10 or 100.",
        steps: [
          step("Problem", "640 − 275", "Hundreds: 600 − 200 = 400"),
          step("Tens", "40 − 70 is short", "Borrow 100: 140 − 70 = 70, and the front becomes 300"),
          step("Ones", "0 − 5 needs a borrow", "365")
        ],
        examples: [
          ex("640 − 275", ["400, then adjust 40 − 70", "365"], 365),
          ex("800 − 346", ["500, then 0 − 40 and 0 − 6"], 454),
          ex("520 − 180", ["300 + 40"], 340)
        ],
        warmup: { q: "640 − 275 = ?", ans: 365, hint: "600 − 200 = 400. Then 40 − 70 borrows 100." },
        gen: function () {
          const a = ri(320, 980);
          const b = ri(110, a - 40);
          return card(a + " − " + b + " = ?", a - b, "Subtract hundreds first, then tens and ones.");
        }
      },
      {
        title: "Multiply by 12 to 19",
        line: "Multiply by the units digit, add the neighbor to the right",
        rule: "The teen is 10 + k. From the right, each digit × k, plus the neighbor on its right, plus any carry.",
        concept: "A teen multiplier uses only its units digit. Work from the right: multiply the digit by that units digit, add the neighbor standing to its right, and carry.",
        steps: [
          step("Problem", "34 × 13", "Units digit of 13 is 3"),
          step("Right digit", "4 × 3 = 12", "Write 2, carry 1"),
          step("Next digit", "3 × 3 + 4 + 1 = 14", "442")
        ],
        examples: [
          ex("34 × 13", ["4 × 3 = 12", "3 × 3 + 4 + 1 = 14"], 442),
          ex("56 × 12", ["6 × 2 = 12", "5 × 2 + 6 + 1 = 17"], 672),
          ex("27 × 14", ["7 × 4 = 28", "2 × 4 + 7 + 2 = 17"], 378)
        ],
        warmup: { q: "34 × 13 = ?", ans: 442, hint: "4 × 3 = 12. Then 3 × 3 plus neighbor 4, plus the carry." },
        gen: function () {
          const n = ri(12, 89);
          const m = ri(12, 19);
          const k = m - 10;
          return card(n + " × " + m + " = ?", n * m, "Units digit is " + k + ". Multiply each digit by " + k + " and add the right-hand neighbor.");
        }
      },
      {
        title: "Multiply by 99 & 999",
        line: "Subtract 1 from the number, then write its complement to 9",
        rule: "×99: left is n − 1, right is the complement to 100. ×999: left is n − 1, right is the complement to 1000.",
        concept: "99 and 999 are one less than a power of 10. Subtract 1 for the left part. The right part is how far the original number sits from 100 or 1000, using all-from-9 and the last-from-10.",
        steps: [
          step("Problem", "47 × 99", "Left: 47 − 1 = 46"),
          step("Complement", "100 − 47 = 53", "All from 9, last from 10"),
          step("Answer", "4653", "Join both parts")
        ],
        examples: [
          ex("47 × 99", ["46 | 53"], 4653),
          ex("86 × 99", ["85 | 14"], 8514),
          ex("342 × 999", ["341 | 658"], 341658)
        ],
        warmup: { q: "47 × 99 = ?", ans: 4653, hint: "46 beside the complement of 47, which is 53." },
        gen: function () {
          if (Math.random() < 0.5) {
            const n = ri(12, 97);
            const right = 100 - n;
            return card(n + " × 99 = ?", n * 99, "Left " + (n - 1) + ", right " + (right < 10 ? "0" + right : right) + ".");
          }
          const n = ri(102, 987);
          const right = 1000 - n;
          const padded = String(right).padStart(3, "0");
          return card(n + " × 999 = ?", n * 999, "Left " + (n - 1) + ", right " + padded + ".");
        }
      },
      {
        title: "Fast Division by 9",
        line: "Carry the running digit sum across from left to right",
        rule: "Bring down the first digit. Each next quotient digit is the running sum. For an exact multiple, the final sum is 9 or 18 and the remainder is 0.",
        concept: "Division by 9 walks from the left. The first digit drops into the quotient, and every new digit is added to the running total. Carries move left when the sum reaches 10 or more.",
        steps: [
          step("Problem", "243 ÷ 9", "First digit 2"),
          step("Running sum", "2 + 4 = 6, then 6 + 3 = 9", "Final 9 means remainder 0"),
          step("Answer", "27", "Carry 1 from the last 9 onto the 6")
        ],
        examples: [
          ex("243 ÷ 9", ["2 | 6 | 9, carry to make 27"], 27),
          ex("171 ÷ 9", ["1 | 8 | 9"], 19),
          ex("504 ÷ 9", ["5 | 5 | 9"], 56)
        ],
        warmup: { q: "243 ÷ 9 = ?", ans: 27, hint: "Running sums 2, 6, 9. The final 9 carries 1." },
        gen: function () {
          const q = ri(12, 98);
          const n = q * 9;
          return card(n + " ÷ 9 = ?", q, "Add the digits from the left. An exact multiple ends on 9 or 18.");
        }
      },
      {
        title: "Lightning Square Roots",
        line: "Match the ending digit, then squeeze between perfect squares",
        rule: "The last digit of a square is 0, 1, 4, 5, 6, or 9. Pair the number between two tens squares, then test the units digit.",
        concept: "Split the perfect square into a front group and a last digit. The last digit suggests the units digit of the root. The front group tells you which ten it sits between.",
        steps: [
          step("Problem", "√2025", "Between 40² = 1600 and 50² = 2500"),
          step("Ending", "Ends in 5", "Units digit of the root is 5"),
          step("Answer", "45", "45² = 2025")
        ],
        examples: [
          ex("Square root of 2025", ["Between 40 and 50", "Ends in 5"], 45),
          ex("Square root of 1369", ["Between 30 and 40", "Ends in 9, so 3 or 7"], 37),
          ex("Square root of 7744", ["Between 80 and 90", "Ends in 4"], 88)
        ],
        warmup: { q: "Square root of 2025 = ?", ans: 45, hint: "Between 40² and 50², and it ends in 5." },
        gen: function () {
          const r = ri(12, 89);
          const n = r * r;
          const ten = Math.floor(r / 10) * 10;
          return card("Square root of " + n + " = ?", r, "Between " + ten + "² and " + (ten + 10) + "². Check the last digit.");
        }
      },
      {
        title: "Same Tens, Ones Add to 10",
        line: "Front digit times the next number, then multiply the ones",
        rule: "If both numbers share tens digit t and the ones add to 10, the front is t × (t + 1) and the ending is the product of the ones.",
        concept: "Pairs such as 43 × 47 share a tens digit and their ones make 10. Multiply the tens digit by the next whole number, then multiply the ones.",
        steps: [
          step("Problem", "43 × 47", "Tens digit 4, ones 3 and 7"),
          step("Front", "4 × 5 = 20", "Next number after 4"),
          step("Ending", "3 × 7 = 21", "2021")
        ],
        examples: [
          ex("43 × 47", ["4 × 5 = 20", "3 × 7 = 21"], 2021),
          ex("62 × 68", ["6 × 7 = 42", "2 × 8 = 16"], 4216),
          ex("35 × 35", ["3 × 4 = 12", "5 × 5 = 25"], 1225)
        ],
        warmup: { q: "43 × 47 = ?", ans: 2021, hint: "4 × 5 = 20 and 3 × 7 = 21." },
        gen: function () {
          const t = ri(2, 8);
          const a = ri(1, 9);
          const b = 10 - a;
          const n = t * 10 + a;
          const m = t * 10 + b;
          const end = a * b;
          return card(n + " × " + m + " = ?", n * m, t + " × " + (t + 1) + " = " + (t * (t + 1)) + ", then " + a + " × " + b + " = " + (end < 10 ? "0" + end : end) + ".");
        }
      },
      {
        title: "Multiply Above & Below 100",
        line: "Adjust across 100, borrow 1 from the base, subtract the gap product",
        rule: "One number is 100 − a and the other is 100 + b. Cross-adjust, then subtract a × b from that many hundreds.",
        concept: "One factor is under 100 and the other is over it. Cross-adjust to get the hundreds, then subtract the product of the two gaps. Equal gaps are simply 10000 minus the gap squared.",
        steps: [
          step("Problem", "96 × 104", "Gaps −4 and +4"),
          step("Base", "10000 − 4²", "Equal gaps cancel the cross"),
          step("Answer", "9984", "10000 − 16")
        ],
        examples: [
          ex("96 × 104", ["10000 − 16"], 9984),
          ex("97 × 106", ["103 hundreds minus 3 × 6"], 10282),
          ex("94 × 103", ["97 hundreds minus 6 × 3"], 9682)
        ],
        warmup: { q: "96 × 104 = ?", ans: 9984, hint: "Equal gap 4. 10000 − 16 = 9984." },
        gen: function () {
          const a = ri(2, 9);
          const b = ri(2, 9);
          const n = 100 - a;
          const m = 100 + b;
          return card(n + " × " + m + " = ?", n * m, "Cross-adjust to " + (100 - a + b) + " hundreds, then subtract " + a + " × " + b + ".");
        }
      },
      {
        title: "Multiply Any 2-Digit × 2-Digit (Criss-Cross)",
        line: "Vertical right, cross-multiply and add, then vertical left",
        rule: "Right: ones × ones. Middle: the two cross products added. Left: tens × tens. Carry as you go.",
        concept: "Urdhva Tiryagbhyam multiplies any two 2-digit numbers in three moves. The right column is vertical, the middle is the cross, and the left column is vertical again.",
        steps: [
          step("Problem", "34 × 27", "Right: 4 × 7 = 28"),
          step("Cross", "3 × 7 + 4 × 2 = 29", "Plus carry 2 is 31"),
          step("Left", "3 × 2 + 3 = 9", "918")
        ],
        examples: [
          ex("34 × 27", ["4 × 7 = 28", "21 + 8 = 29", "6 plus carries"], 918),
          ex("23 × 14", ["3 × 4 = 12", "8 + 3 = 11", "2"], 322),
          ex("41 × 32", ["1 × 2 = 2", "8 + 3 = 11", "12"], 1312)
        ],
        warmup: { q: "34 × 27 = ?", ans: 918, hint: "Right 28, cross 29, then the tens, carrying as you go." },
        gen: function () {
          const a = ri(12, 79);
          const b = ri(12, 79);
          return card(a + " × " + b + " = ?", a * b, "Ones vertically, then the cross sum, then the tens.");
        }
      },
      {
        title: "Multiply Near Any Base (200, 500, 1000)",
        line: "Cross-adjust from the base, scale by the base, attach the product",
        rule: "Find both gaps from the base. Cross-add one gap onto the other number, scale by base ÷ 100, then attach the product of the gaps.",
        concept: "The same base method works at 200, 500, and 1000. Cross-adjust first. Scale by 2 for base 200, by 5 for base 500, and by 10 for base 1000, then attach the gap product in the right number of digits.",
        steps: [
          step("Problem", "204 × 206", "Base 200, gaps +4 and +6"),
          step("Cross and scale", "204 + 6 = 210, times 2 = 420", "200 is 2 hundreds"),
          step("Attach", "4 × 6 = 24", "42024")
        ],
        examples: [
          ex("204 × 206", ["210 × 2 = 420", "4 × 6 = 24"], 42024),
          ex("506 × 504", ["510 × 5 = 2550", "6 × 4 = 24"], 255024),
          ex("996 × 992", ["988 | 032"], 988032)
        ],
        warmup: { q: "204 × 206 = ?", ans: 42024, hint: "210 doubled is 420, then attach 24." },
        gen: function () {
          const base = pick([200, 500, 1000]);
          const scale = base / 100;
          const span = base === 1000 ? 12 : 8;
          const d1 = ri(-span, span) || 2;
          const d2 = ri(-span, span) || 3;
          const a = base + d1;
          const b = base + d2;
          const cross = a + d2;
          return card(a + " × " + b + " = ?", a * b, "Cross " + cross + " × " + scale + ", then attach " + d1 + " × " + d2 + ".");
        }
      },
      {
        title: "Reverse Percentages",
        line: "Work backward from a 10%, 20%, or 25% discount to find the original",
        rule: "10% off leaves 90% (÷9 ×10). 20% off leaves 80% (÷8 ×10). 25% off leaves 75% (÷3 ×4).",
        concept: "A sale price is what is left after the discount, not the discount itself. Divide by the remaining percent and multiply back to 100%.",
        steps: [
          step("Problem", "20% off leaves 80", "80 is 80% of the original"),
          step("One part", "80 ÷ 8 = 10", "10% is 10"),
          step("Original", "10 × 10 = 100", "The price was 100")
        ],
        examples: [
          ex("After 20% off the price is 80. Original = ?", ["80 is 8 parts", "10 × 10"], 100),
          ex("After 10% off the price is 180. Original = ?", ["180 ÷ 9 × 10"], 200),
          ex("After 25% off the price is 75. Original = ?", ["75 ÷ 3 × 4"], 100)
        ],
        warmup: { q: "After 20% off the price is 80. Original price = ?", ans: 100, hint: "80 is 8 parts of 10. Original is 10 × 10." },
        gen: function () {
          const kind = pick([
            { off: 10, div: 9, mul: 10 },
            { off: 20, div: 8, mul: 10 },
            { off: 25, div: 3, mul: 4 }
          ]);
          const parts = ri(4, 24);
          const sale = parts * kind.div;
          const original = parts * kind.mul;
          return card("After " + kind.off + "% off the price is " + sale + ". Original price = ?", original, "Divide by " + kind.div + ", then multiply by " + kind.mul + ".");
        }
      },
      {
        title: "Lightning Cube Roots",
        line: "Check the last digit for the ones, bracket the front for the tens",
        rule: "Cube endings: 2↔8 and 3↔7 swap. 0, 1, 4, 5, 6, and 9 stay. The front group sits between two cubes.",
        concept: "A perfect cube reveals its root from the ending digit and the front group. Ignore the last three digits, find the largest cube that fits in what remains, and read the units digit from the ending.",
        steps: [
          step("Problem", "Cube root of 13824", "Ends in 4, so the units digit is 4"),
          step("Front", "13 is between 8 and 27", "2³ = 8 and 3³ = 27, so the tens digit is 2"),
          step("Answer", "24", "24³ = 13824")
        ],
        examples: [
          ex("Cube root of 13824", ["Ends in 4", "Front 13 gives 2"], 24),
          ex("Cube root of 8000", ["Ends in 0", "Front 8 is 2³"], 20),
          ex("Cube root of 12167", ["Ends in 7, units 3", "Front 12 gives 2"], 23)
        ],
        warmup: { q: "Cube root of 13824 = ?", ans: 24, hint: "Ends in 4. 8 ≤ 13 < 27, so the tens digit is 2." },
        gen: function () {
          const r = ri(6, 29);
          const n = r * r * r;
          const tens = Math.floor(r / 10);
          return card("Cube root of " + n + " = ?", r, "Last digit gives the ones. The front group is near " + tens + "³.");
        }
      },
      {
        title: "3-Digit × 2-Digit Criss-Cross",
        line: "Slide the 2-digit multiplier across the 3-digit number",
        rule: "Treat the 2-digit number as three digits with a leading 0. Slide it across: ones, then the first cross, the middle star, the next cross, then the leading digit.",
        concept: "A 3-digit times a 2-digit number is the same criss-cross with one extra column. Slide the shorter number from the right, adding the overlapping products at each stop.",
        steps: [
          step("Problem", "213 × 24", "Slide 24 across 213"),
          step("Columns", "Right 12, then 2+9, then 4+3, then 4", "Carry along the way"),
          step("Answer", "5112", "213 × 24 = 5112")
        ],
        examples: [
          ex("213 × 24", ["Slide 24 from the right"], 5112),
          ex("125 × 16", ["125 × 10 + 125 × 6"], 2000),
          ex("340 × 12", ["340 × 10 + 340 × 2"], 4080)
        ],
        warmup: { q: "213 × 24 = ?", ans: 5112, hint: "Slide 24 across 213 from the right." },
        gen: function () {
          const a = ri(112, 640);
          const b = ri(12, 36);
          return card(a + " × " + b + " = ?", a * b, "Slide " + b + " across " + a + " from the right.");
        }
      },
      {
        title: "Square Any 3-Digit Number",
        line: "Jump to the nearest hundred, multiply both sides, add the square",
        rule: "Let H be the nearest hundred and d = n − H. Then n² = H × (n + d) + d².",
        concept: "Jump to the nearest hundred. The same gap on the other side makes a partner. Multiply the hundred by that partner and add the gap squared.",
        steps: [
          step("Problem", "296²", "Nearest hundred is 300, gap −4"),
          step("Partner", "296 − 4 = 292", "300 × 292 = 87600"),
          step("Add the square", "4² = 16", "87616")
        ],
        examples: [
          ex("296²", ["300 × 292 + 16"], 87616),
          ex("180²", ["200 × 160 + 400"], 32400),
          ex("312²", ["300 × 324 + 144"], 97344)
        ],
        warmup: { q: "296² = ?", ans: 87616, hint: "300 × 292 + 16." },
        gen: function () {
          let n = ri(110, 890);
          const H = Math.round(n / 100) * 100;
          if (n === H) n += 6;
          const d = n - H;
          return card(n + "² = ?", n * n, "Nearest hundred " + H + ". " + H + " × " + (n + d) + " + " + (d * d) + ".");
        }
      }
    ];
    days.push({
      title: "Grandmaster Speed Challenge",
      line: "Mix criss-cross, bases, roots, and reverse percentages in one medal run",
      rule: "Name the pattern first, then use only that shortcut.",
      concept: "The last day mixes the Grandmaster shortcuts. Spot whether the question is a criss-cross, a base, a root, a complement, or a reverse percentage before you calculate.",
      steps: [
        step("Problem", "43 × 47", "Same tens, ones add to 10"),
        step("Shortcut", "4 × 5 = 20 and 3 × 7 = 21", "Do not use long multiplication"),
        step("Answer", "2021", "One pattern, one line")
      ],
      examples: [
        ex("43 × 47", ["20 | 21"], 2021),
        ex("47 × 99", ["46 | 53"], 4653),
        ex("Square root of 2025", ["45"], 45)
      ],
      warmup: { q: "43 × 47 = ?", ans: 2021, hint: "4 × 5 and 3 × 7." },
      gen: function () {
        const earlier = days[ri(0, 12)];
        return earlier.gen();
      }
    });
    return days;
  }

  const LEVELS = {
    fusion14t: turboDays(),
    fusion14g: grandDays()
  };

  function fusionLevelDay(courseId, dayNum) {
    const list = LEVELS[courseId];
    if (!list) return null;
    const index = Math.max(0, Math.min(list.length - 1, Number(dayNum) - 1));
    return pack(courseId, index + 1, list[index]);
  }

  if (typeof window !== "undefined") window.fusionLevelDay = fusionLevelDay;
  if (typeof module !== "undefined" && module.exports) module.exports = { fusionLevelDay: fusionLevelDay };
})();
