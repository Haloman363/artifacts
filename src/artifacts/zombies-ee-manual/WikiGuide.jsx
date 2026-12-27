import { createElement, useEffect, useState } from "react";
import { useStored } from "./useStored.js";

const WIKI = "https://callofduty.fandom.com/wiki/";
const wikiUrl = (page) => WIKI + encodeURI(page.replace(/ /g, "_")).replace(/\?/g, "%3F");

const API = "https://callofduty.fandom.com/api.php?action=parse&prop=text&redirects=1&format=json&origin=*&page=";
const IMG_HOST = "https://static.wikia.nocookie.net/";
const KEEP = new Set("P UL OL LI B I STRONG EM U H4 H5 TABLE TBODY THEAD TR TD TH BR DL DT DD FIGURE FIGCAPTION".split(" "));
const DROP = "script,style,aside,noscript,svg,input,label,video,audio,iframe,.toc,.mw-editsection,sup.reference,.navbox,.va-titleicons,[class*=navbox],.mw-empty-elt";
const JUNK = /trivia|video|reference|see also|transcript|quote|skin|appearance|achievement|cutscene|variant|attachment|story|backstory/i;

// The wiki's HTML is untrusted: rebuild it as React elements from an allowlist,
// never inject the markup itself.
function toReact(node, key, zoom) {
  if (node.nodeType === 3) {
    const t = node.textContent;
    return !t.trim() && /^(TABLE|TBODY|THEAD|TR)$/.test(node.parentNode.tagName) ? null : t;
  }
  if (node.nodeType !== 1) return null;
  const tag = node.tagName;
  if (tag === "IMG") {
    const src = node.getAttribute("data-src") || node.getAttribute("src") || "";
    if (!src.startsWith(IMG_HOST) || Number(node.getAttribute("width")) < 60) return null;
    const alt = node.getAttribute("alt") || "";
    return (
      <button key={key} type="button" className="shot" aria-label={`Enlarge image ${alt}`}
        onClick={() => zoom(src.replace(/\/scale-to-width-down\/\d+/, ""))}>
        <img src={src} alt={alt} width={node.getAttribute("width") || undefined} loading="lazy" referrerPolicy="no-referrer" />
      </button>
    );
  }
  const kids = [...node.childNodes].map((n, i) => toReact(n, i, zoom));
  if (tag === "A") {
    const href = node.getAttribute("href") || "";
    if (node.querySelector("img") || !href.startsWith("/wiki/")) return <span key={key}>{kids}</span>;
    return <a key={key} href={"https://callofduty.fandom.com" + href} target="_blank" rel="noopener noreferrer">{kids}</a>;
  }
  if (!KEEP.has(tag)) return <span key={key}>{kids}</span>;
  const props = { key };
  if (tag === "TD" || tag === "TH") {
    props.colSpan = Number(node.getAttribute("colspan")) || undefined;
    props.rowSpan = Number(node.getAttribute("rowspan")) || undefined;
  }
  return createElement(tag.toLowerCase(), props, tag === "BR" ? undefined : kids);
}

// Split the page at h2/h3 into { title, nodes }.
function sections(html, only) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll(DROP).forEach((n) => n.remove());
  const out = [{ title: "Overview", level: 2, nodes: [] }];
  for (const el of (doc.querySelector(".mw-parser-output") || doc.body).children) {
    if (el.tagName === "H2" || el.tagName === "H3") {
      out.push({ title: el.textContent.trim(), level: Number(el.tagName[1]), nodes: [] });
    } else out.at(-1).nodes.push(el);
  }
  let skip = 0; // level of the junk heading we are inside
  let keep = 0; // level of the wanted heading we are inside
  return out.filter((s) => {
    if (skip && s.level > skip) return false;
    skip = JUNK.test(s.title) ? s.level : 0;
    if (skip) return false;
    if (only) {
      if (s.title === only) keep = s.level;
      else if (s.level <= keep) keep = 0;
      if (!keep) return false;
    }
    return s.nodes.some((n) => n.textContent.trim() || n.querySelector("img"));
  });
}

export default function WikiGuide({ page, only }) {
  const [state, setState] = useState({});
  const [zoomed, setZoomed] = useState(null);
  const [done, setDone] = useStored(`zee:done:${page}`, []);

  useEffect(() => {
    let live = true;
    setState({});
    fetch(API + encodeURIComponent(page))
      .then((r) => r.json())
      .then((d) => {
        if (d.error) throw new Error(d.error.info);
        if (live) setState({ list: sections(d.parse.text["*"], only) });
      })
      .catch((e) => live && setState({ error: e.message }));
    return () => { live = false; };
  }, [page, only]);

  const { list, error } = state;
  if (error) return <div className="note"><span className="ic">⚠</span><div>Couldn't load the guide ({error}). Guides you've opened before work offline. <a href={wikiUrl(page)} target="_blank" rel="noopener noreferrer">Open on the wiki</a></div></div>;
  if (!list) return <p className="credit" role="status">Loading guide…</p>;

  const count = list.filter((s) => done.includes(s.title)).length;
  return (
    <>
      <div className="seg">
        <span className="credit">{count} / {list.length} sections done</span>
        {count > 0 && <button type="button" className="chip" onClick={() => setDone([])}>Reset for new match</button>}
      </div>
      {list.map((s, i) => (
        <details key={i} className={"gsec" + (done.includes(s.title) ? " done" : "")}>
          <summary>
            <input type="checkbox" aria-label={`Mark ${s.title} done`} checked={done.includes(s.title)}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => setDone(e.target.checked ? [...done, s.title] : done.filter((t) => t !== s.title))} />
            {s.title}
          </summary>
          <div className="wiki">{s.nodes.map((n, j) => toReact(n, j, setZoomed))}</div>
        </details>
      ))}
      <p className="credit">
        Text and images from <a href={wikiUrl(page)} target="_blank" rel="noopener noreferrer">“{page}” on the Call of Duty Wiki</a> (CC BY-SA).
      </p>
      {zoomed && (
        <button type="button" className="zoom" aria-label="Close image" onClick={() => setZoomed(null)}>
          <img src={zoomed} alt="" referrerPolicy="no-referrer" />
        </button>
      )}
    </>
  );
}
