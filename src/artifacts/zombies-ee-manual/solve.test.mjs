import assert from "node:assert";
import { solveDials, punchPresses, parseClock, mahjongOrder } from "./solve.js";

// every one of the 10^4 starting states must solve
for (let n = 0; n < 10000; n++) {
  const now = [...String(n).padStart(4, "0")].map(Number);
  const turns = solveDials(now);
  const end = [...now];
  turns.forEach((t, i) => [i - 1, i, i + 1].forEach((j) => j >= 0 && j < 4 && (end[j] = (end[j] + t) % 10)));
  assert.deepStrictEqual(end, [2, 7, 4, 6], String(now));
}
assert.deepStrictEqual(punchPresses(parseClock("1045"), parseClock("1:00")), { melee: 2, interact: 1 });
assert.strictEqual(parseClock("1100"), 660);
assert.strictEqual(parseClock("1110"), null);
const p = (dir, num) => ({ dir, num });
assert.deepStrictEqual(mahjongOrder([p("N", 3), p("E", 1), p("S", 4), p("W", 2)]), ["E", "W", "N", "S"]);
assert.strictEqual(mahjongOrder([p("N", 1), p("N", 2), p("S", 3), p("W", 4)]), null);
console.log("ok");
