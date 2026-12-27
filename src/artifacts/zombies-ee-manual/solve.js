// Pure puzzle logic. Self-check: node solve.test.mjs

// Call of the Dead lighthouse: turning a dial adds 1 to it and to its neighbours.
// Returns how many times to turn each of the 4 dials (top to bottom).
export function solveDials(now, target = [2, 7, 4, 6]) {
  const need = target.map((t, i) => (t - now[i] + 10) % 10);
  for (let first = 0; first < 10; first++) {
    const turns = [first];
    const got = [0, 0, 0, 0];
    for (let i = 0; i < 3; i++) {
      // dial i is only affected by turns i-1, i, i+1, so it fixes turn i+1
      turns[i + 1] = (need[i] - turns[i] - (turns[i - 1] ?? 0) + 20) % 10;
    }
    turns.forEach((t, i) => [i - 1, i, i + 1].forEach((j) => j >= 0 && j < 4 && (got[j] += t)));
    if (got.every((g, i) => g % 10 === need[i])) return turns;
  }
  return null;
}

// Alpha Omega punch clock: interact = +15 min, melee = +1 hour, 12-hour dial.
export function punchPresses(fromMin, toMin) {
  const d = (((toMin - fromMin) % 720) + 720) % 720;
  return { melee: Math.floor(d / 60), interact: Math.round((d % 60) / 15) };
}

// "1100" -> minutes past 12. Returns null unless it is a quarter-hour time.
export function parseClock(text) {
  const digits = text.replace(/\D/g, "");
  if (digits.length < 3 || digits.length > 4) return null;
  const h = Number(digits.slice(0, -2));
  const m = Number(digits.slice(-2));
  return h > 23 || m > 59 || m % 15 ? null : (h % 12) * 60 + m;
}

// Die Rise: each colour pairs a compass tile with a number tile (its hit order).
export function mahjongOrder(picks) {
  const set = picks.filter((p) => p.dir && p.num);
  const unique = (k) => new Set(set.map((p) => p[k])).size === set.length;
  if (set.length < 4 || !unique("dir") || !unique("num")) return null;
  return [...set].sort((a, b) => a.num - b.num).map((p) => p.dir);
}
