import { useStored } from "./useStored.js";
import { solveDials, punchPresses, parseClock, mahjongOrder } from "./solve.js";

const num = (v) => Number(v);

function Pick({ label, value, onChange, options }) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">–</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  );
}

const DIALS = ["Yellow (top)", "Orange", "Blue", "Purple (bottom)"];
function Dials() {
  const [now, setNow] = useStored("zee:s:dials", ["", "", "", ""]);
  const ready = now.every((v) => v !== "");
  const turns = ready && solveDials(now.map(num));
  return (
    <>
      <p>Enter what each dial shows now. Target code is 2-7-4-6. Turning a dial also advances the ones touching it.</p>
      {DIALS.map((d, i) => (
        <div className="frow" key={d}>
          <span>{d}</span>
          <Pick label={d} value={now[i]} options={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]} onChange={(v) => setNow(now.map((x, j) => (j === i ? v : x)))} />
        </div>
      ))}
      {turns && <div className="out" role="status">{turns.every((t) => !t) ? "Solved." : DIALS.map((d, i) => <div key={d}>{d}: turn {turns[i]}×</div>)}</div>}
    </>
  );
}

const DIRS = ["North", "East", "South", "West"];
const COLORS = ["Red", "Blue", "Green", "Black"];
function Mahjong() {
  const [picks, setPicks] = useStored("zee:s:mahjong", COLORS.map(() => ({ dir: "", num: "" })));
  const set = (i, patch) => setPicks(picks.map((p, j) => (j === i ? { ...p, ...patch } : p)));
  const order = mahjongOrder(picks);
  return (
    <>
      <p>For each colour, enter the wind tile's direction and the bamboo number. The bird tile is 1.</p>
      {COLORS.map((c, i) => (
        <div className="frow" key={c}>
          <span>{c}</span>
          <Pick label={`${c} direction`} value={picks[i].dir} options={DIRS} onChange={(v) => set(i, { dir: v })} />
          <Pick label={`${c} number`} value={picks[i].num} options={[1, 2, 3, 4]} onChange={(v) => set(i, { num: v })} />
        </div>
      ))}
      <div className="out" role="status">{order ? <>Galvaknuckle the tower posts: <b>{order.join(" → ")}</b></> : "Fill all four, with no repeats."}</div>
    </>
  );
}

const ROOMS = ["Billiards Room", "Entrance Hall", "Trophy Room", "Main Hall", "Library", "Wine Cellar", "Dining Room"];
function Zodiac() {
  const blank = () => ({ room: "", sign: "", n: "" });
  const [rows, setRows] = useStored("zee:s:zodiac", [blank(), blank(), blank()]);
  const set = (i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const full = rows.every((r) => r.room && r.n !== "");
  const order = [...rows].sort((a, b) => a.n - b.n);
  const tie = full && new Set(rows.map((r) => r.n)).size < 3;
  return (
    <>
      <p>For each of your three zodiac signs: room, the sign you saw, and the total scratch marks in that room.</p>
      {rows.map((r, i) => (
        <div className="frow" key={i}>
          <Pick label={`Sign ${i + 1} room`} value={r.room} options={ROOMS} onChange={(v) => set(i, { room: v })} />
          <input aria-label={`Sign ${i + 1} name`} placeholder="sign" size="8" value={r.sign} onChange={(e) => set(i, { sign: e.target.value })} />
          <Pick label={`Sign ${i + 1} scratches`} value={r.n} options={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]} onChange={(v) => set(i, { n: v })} />
        </div>
      ))}
      {full && <div className="out" role="status">{tie ? "Two totals match. Recount the scratches." : <>Telescope order: <b>{order.map((r) => r.sign || r.room).join(" → ")}</b></>}</div>}
    </>
  );
}

// [symbol, where the hour lever is]
const CLOCKS = [
  ["▲ Up triangle", "Engine Room, bottom-left lever"],
  ["▼ Down triangle", "Engine Room, top-right lever"],
  ["⍋ Up dash triangle", "Poop Deck, left lever"],
  ["⍒ Down dash triangle", "Poop Deck, right lever"],
];
function Clocks() {
  const [times, setTimes] = useStored("zee:s:clocks", ["", "", "", ""]);
  return (
    <>
      <p>Enter the time on the clock that belongs to each chalk symbol. Lever positions are read like a clock face.</p>
      {CLOCKS.map(([sym, lever], i) => {
        const [h, m] = times[i].split(":").map(num);
        return (
          <div key={sym} className="frow">
            <span>{sym}</span>
            <input type="time" aria-label={`${sym} time`} value={times[i]} onChange={(e) => setTimes(times.map((x, j) => (j === i ? e.target.value : x)))} />
            {times[i] && <div className="out">Bridge {sym.split(" ")[0]} lever → <b>{Math.round(m / 5) % 12 || 12}</b> · {lever} → <b>{h % 12 || 12}</b></div>}
          </div>
        );
      })}
      <p className="credit">Order: all Bridge levers (minutes), then Poop Deck, then Engine Room (hours).</p>
    </>
  );
}

function Punch() {
  const [now, setNow] = useStored("zee:s:punchNow", "");
  const [code, setCode] = useStored("zee:s:punchCode", "");
  const from = parseClock(now);
  const to = parseClock(code);
  const p = from !== null && to !== null && punchPresses(from, to);
  return (
    <>
      <p>Enter the time the punch clock shows and the broadcast digits (1100 = 11:00).</p>
      <div className="frow"><span>Clock shows</span><input inputMode="numeric" aria-label="Clock shows" placeholder="1200" value={now} onChange={(e) => setNow(e.target.value)} /></div>
      <div className="frow"><span>Code</span><input inputMode="numeric" aria-label="Broadcast code" placeholder="1100" value={code} onChange={(e) => setCode(e.target.value)} /></div>
      {p && <div className="out" role="status">Melee <b>{p.melee}×</b> (hours), then interact <b>{p.interact}×</b> (15 minutes).</div>}
    </>
  );
}

function Piano() {
  return (
    <>
      <p>Lightning puzzle in the Crazy Place. Bottom row only, keys numbered left to right. The chords never change; shoot each set with the Lightning staff.</p>
      {["136", "357", "246"].map((chord, i) => (
        <div key={chord}>
          <div className="credit">Chord {i + 1}: {[...chord].join(" · ")}</div>
          <div className="keys">
            {[1, 2, 3, 4, 5, 6, 7].map((k) => <span key={k} className={chord.includes(k) ? "on" : ""}>{k}</span>)}
          </div>
        </div>
      ))}
    </>
  );
}

const reference = (text, file) => function Reference() {
  return (
    <>
      <p>{text}</p>
      <a href={file} target="_blank" rel="noopener noreferrer">
        <img referrerPolicy="no-referrer" src={file} alt="Symbol key" loading="lazy" />
      </a>
    </>
  );
};

const PADS = [["Red", "#c0392b"], ["Green", "#27884a"], ["Blue", "#2a62c9"], ["Yellow", "#b58a00"]];
const SAFE = ["⚡ Bolt", "◒ Half circle box", "⁘ Dotted circle", "⇧ Diamond arrow"];

function Sequence({ storeKey, items, text, max }) {
  const [seq, setSeq] = useStored(storeKey, []);
  return (
    <>
      <p>{text}</p>
      <div className="frow">
        {items.map(([name, color]) => (
          <button key={name} type="button" className={color ? "pad" : "chip"} style={color ? { background: color } : null}
            disabled={max && seq.length >= max} onClick={() => setSeq([...seq, name])}>{name}</button>
        ))}
      </div>
      <div className="out" role="status">{seq.length ? seq.map((s, i) => `${i + 1}. ${s}`).join("   ") : "Tap in the order you see it."}</div>
      <div className="frow" style={{ marginTop: 10 }}>
        <button type="button" className="chip" onClick={() => setSeq(seq.slice(0, -1))}>Undo</button>
        <button type="button" className="chip" onClick={() => setSeq([])}>Clear</button>
      </div>
    </>
  );
}

const GLYPHS = ["", "♀", "≢", "◇", "✳", "☾", "⊖", "⊙", "∴", "△", "D", "†", "✕"];
function Grid({ storeKey, size, text }) {
  const [cells, setCells] = useStored(storeKey, Array(size).fill(0));
  const [brush, setBrush] = useStored(storeKey + ":brush", 1);
  return (
    <>
      <p>{text}</p>
      <div className="seg">
        {GLYPHS.slice(1).map((g, i) => (
          <button key={g} type="button" className={"chip" + (brush === i + 1 ? " on" : "")} aria-pressed={brush === i + 1} onClick={() => setBrush(i + 1)}>{g}</button>
        ))}
      </div>
      <div className="cells">
        {cells.map((c, i) => (
          <button key={i} type="button" aria-label={`Tile ${i + 1}: ${GLYPHS[c] || "empty"}`}
            className={"cell" + (c && cells.filter((x) => x === c).length > 1 ? " pair" : "")}
            onClick={() => setCells(cells.map((x, j) => (j !== i ? x : x === brush ? 0 : brush)))}>
            {GLYPHS[c]}
          </button>
        ))}
      </div>
      <button type="button" className="chip" onClick={() => setCells(Array(size).fill(0))}>Clear</button>
    </>
  );
}

export const SOLVERS = {
  dials: { title: "Lighthouse dial solver", map: "Call of the Dead", C: Dials },
  tiles: { title: "Matching tile tracker", map: "Shangri-La", C: () => <Grid storeKey="zee:s:tiles" size={24} text="Pick the symbol, tap the tile you found it on. Matching tiles light up. Number the plates however you like, but keep it consistent." /> },
  simon: { title: "Simon Says recorder", map: "Moon / Blood of the Dead", C: () => <Sequence storeKey="zee:s:simon" items={PADS} text="Tap each colour as the game flashes it, then read it back." /> },
  mahjong: { title: "Mahjong tower order", map: "Die Rise", C: Mahjong },
  piano: { title: "Lightning staff chords", map: "Origins", C: Piano },
  ice: { title: "Ice staff symbol key", map: "Origins", C: reference("Match the dot pattern on the wall panel to its stone symbol, then shoot that stone.", "https://static.wikia.nocookie.net/callofduty/images/3/39/Ice_Staff_Challenge_Symbols_Key_Origins_BOII.png/revision/latest/scale-to-width-down/900?cb=20241223212950") },
  wind: { title: "Wind staff ring key", map: "Origins", C: reference("Rotate each ring until its symbol matches the pillar it points at. This solution never changes.", "https://static.wikia.nocookie.net/callofduty/images/a/ab/Wind_Staff_Challenge_Symbols_Key_Origins_BOII.png/revision/latest/scale-to-width-down/900?cb=20241223232714") },
  fire: { title: "Fire staff torch key", map: "Origins", C: reference("Convert the four lit wall symbols to numbers, then light those church torches. 4 is always one of them.", "https://static.wikia.nocookie.net/callofduty/images/d/d5/Fire_Staff_Challenge_Symbols_Key_Origins_BOII.png/revision/latest/scale-to-width-down/900?cb=20241223214223") },
  safe: { title: "Groph's safe code", map: "Der Eisendrache", C: () => <Sequence storeKey="zee:s:safe" max={3} items={SAFE.map((s) => [s])} text="Record the three symbols on the safe, top to bottom, then type them into the radio room terminal." /> },
  memory: { title: "Terminal memory game", map: "Der Eisendrache", C: () => <Grid storeKey="zee:s:memory" size={4} text="Before the screens blank, place each symbol on its screen (left to right)." /> },
  clocks: { title: "Clock and lever solver", map: "Voyage of Despair", C: Clocks },
  zodiac: { title: "Zodiac telescope order", map: "Dead of the Night", C: Zodiac },
  punch: { title: "Punch clock calculator", map: "Alpha Omega", C: Punch },
};

export default function Solvers({ ids }) {
  return ids.map((id) => {
    const { title, map, C } = SOLVERS[id];
    return (
      <section className="solver" key={id}>
        <h3>{title}</h3>
        <div className="credit" style={{ margin: "0 0 8px" }}>{map}</div>
        <C />
      </section>
    );
  });
}
