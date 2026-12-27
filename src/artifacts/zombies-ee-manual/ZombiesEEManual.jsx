import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { DATA } from "./data.js";
import WikiGuide from "./WikiGuide.jsx";
import Solvers, { SOLVERS } from "./Solvers.jsx";
import "./zombies.css";

const ALL = DATA.flatMap((g) => g.maps.map((m) => ({ ...m, game: g.name, id: `${g.id}.${m.n}` })));
const pageOf = (m) => (m.url ? decodeURIComponent(m.url.split("#")[0]).replace(/_/g, " ") : null);
const hideBroken = (e) => { e.currentTarget.style.display = "none"; };

function Pips({ d }) {
  return (
    <span className="pips" role="img" aria-label={`difficulty ${d} of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <span key={i} className={"pip" + (i <= d ? " on" : "")} />)}
    </span>
  );
}

function Seg({ options, value, onChange }) {
  return (
    <div className="seg">
      {options.map(([id, label]) => (
        <button key={id} type="button" className={"chip" + (value === id ? " on" : "")} aria-pressed={value === id} onClick={() => onChange(id)}>{label}</button>
      ))}
    </div>
  );
}

function Sheet({ map, onClose }) {
  const quest = map.noee ? null : pageOf(map);
  const [tab, setTab] = useState("guide");
  const [build, setBuild] = useState(map.builds?.[0]);
  const [variant, setVariant] = useState(quest);
  const video = "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(`${map.n} ${map.game} zombies ${map.noee ? "song" : "easter egg guide"}`);

  const tabs = [
    ["guide", map.noee ? "Info" : "Walkthrough"],
    map.solvers && ["solve", "Solvers"],
    map.builds && ["build", "Wonder weapons"],
  ].filter(Boolean);

  return (
    <div className="sheet open" role="dialog" aria-modal="true" aria-label={map.n}>
      <div className="sheet-top">
        <button type="button" className="back" aria-label="Back to map list" onClick={onClose}>‹</button>
        <div>
          <div className="st">{map.n}</div>
          <div className="sq">{map.noee ? "No main quest" : map.q}</div>
        </div>
      </div>
      <div className="sheet-body">
        {map.img && <img className="hero" referrerPolicy="no-referrer" src={map.img} alt={`${map.n} map art`} onError={hideBroken} />}
        <p className="blurb">{map.blurb}</p>
        <div className="stat-strip">
          <div className="stat"><div className="k">Difficulty</div><div className="v">{map.noee ? "—" : `${map.diff} / 5`}</div></div>
          <div className="stat"><div className="k">Players</div><div className="v">{map.players || "1–4"}</div></div>
          {map.reward && <div className="stat" style={{ flexBasis: "100%" }}><div className="k">Reward</div><div className="v">{map.reward}</div></div>}
        </div>

        {tabs.length > 1 && <Seg options={tabs} value={tab} onChange={setTab} />}

        {tab === "guide" && (
          <>
            {map.easter && <><div className="sec">Hidden / Side Easter Egg</div><div className="tip">{map.easter}</div></>}
            {map.rand && <div className="note"><span className="ic">⚠</span><div><b>Randomized steps.</b> Some symbols and item spots change every match. The solvers tab helps with the puzzles.</div></div>}
            {map.solo && <Seg options={[[quest, "Co-op"], [map.solo[0], "Solo"]]} value={variant} onChange={setVariant} />}
            {quest && <WikiGuide key={variant} page={variant} only={map.only} />}
          </>
        )}
        {tab === "solve" && <Solvers ids={map.solvers} />}
        {tab === "build" && (
          <>
            <Seg options={map.builds.map((b) => [b, b.split("/").pop()])} value={build} onChange={setBuild} />
            <WikiGuide key={build} page={build} />
          </>
        )}

        <div className="btnrow">
          <a className="vidbtn" href={video} target="_blank" rel="noopener noreferrer"><span className="pl">▶</span> Watch video guides</a>
        </div>
      </div>
    </div>
  );
}

export default function ZombiesEEManual() {
  const [active, setActive] = useState("waw");
  const [search, setSearch] = useState("");
  const [params, setParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const open = ALL.find((m) => m.id === params.get("m"));

  // lock the page behind the open sheet
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // in the URL so the phone's back button closes the sheet
  const close = () => (location.key === "default" ? setParams({}, { replace: true }) : navigate(-1));
  const q = search.trim().toLowerCase();
  const game = DATA.find((g) => g.id === active);
  const maps = q ? ALL.filter((m) => `${m.n} ${m.q} ${m.game}`.toLowerCase().includes(q)) : ALL.filter((m) => m.game === game?.name);

  return (
    <div className="zee-manual">
      <header>
        <div className="brand">
          <div className="core" aria-hidden="true" />
          <h1>Easter Egg Field Manual<small>WORLD AT WAR → BLACK OPS 4 // MAIN QUESTS</small></h1>
        </div>
        <nav className="tabs" aria-label="Select game">
          {[...DATA, { id: "tools", name: "Solvers", year: "tools" }].map((g) => (
            <button key={g.id} type="button" className={"tab" + (g.id === active && !q ? " active" : "")}
              onClick={() => { setActive(g.id); setSearch(""); window.scrollTo({ top: 0 }); }}>
              {g.name}<span className="yr">{g.year}</span>
            </button>
          ))}
        </nav>
      </header>

      <main>
        <input className="search" type="search" aria-label="Search maps" placeholder="Search all maps or quests" value={search} onChange={(e) => setSearch(e.target.value)} />
        {active === "tools" && !q ? (
          <Solvers ids={Object.keys(SOLVERS)} />
        ) : (
          <>
            {!q && <p className="gsub">{game.sub}</p>}
            {!maps.length && <p className="gsub">No maps match.</p>}
            <div className="grid">
              {maps.map((m) => (
                <button type="button" key={m.id} className={"card" + (m.noee ? " noee" : "")} onClick={() => setParams({ m: m.id })}>
                  {m.img && <img className="art" referrerPolicy="no-referrer" src={m.img.replace("width-down/900", "width-down/600")} alt="" loading="lazy" onError={hideBroken} />}
                  <span className="body">
                    <span className="mname">{m.n}</span>
                    <span className="qname">{m.q}</span>
                    <span className="row">
                      {m.noee ? <span className="meta">No quest</span> : <Pips d={m.diff} />}
                      <span className="meta">{m.players || "1–4"}</span>
                      {m.solvers && <span className="meta" style={{ color: "var(--c115)" }}>⚙ solver</span>}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </main>

      <footer>
        Guides and images from the Call of Duty Wiki (CC BY-SA); game art © Activision.
        <br />Not affiliated with Activision/Treyarch.
      </footer>

      {open && <Sheet key={open.id} map={open} onClose={close} />}
    </div>
  );
}
