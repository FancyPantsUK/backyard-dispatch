import type { Route } from "./+types/dispatch.archive";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { getEditions, searchIndex } from "~/lib/content";
import { pageMeta } from "~/lib/meta";

export function meta(_: Route.MetaArgs) {
  return pageMeta({ title: "The Archive | The Backyard Dispatch", description: "Every edition of The Backyard Dispatch: the front page, the Thesis Tracker, the Scoreboard, the Rant Wall and more, searchable by subject, character or phrase.", path: "/dispatch/archive" });
}

function highlight(text: string, q: string) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text.slice(0, 220) + (text.length > 220 ? "…" : "");
  const start = Math.max(0, i - 90), end = Math.min(text.length, i + q.length + 130);
  return (<>{start > 0 ? "…" : ""}{text.slice(start, i)}<mark>{text.slice(i, i + q.length)}</mark>{text.slice(i + q.length, end)}{end < text.length ? "…" : ""}</>);
}

export default function Archive() {
  const editions = getEditions();
  const index = useMemo(() => searchIndex(), []);
  const [q, setQ] = useState("");
  const [letter, setLetter] = useState("");
  const [edition, setEdition] = useState("");
  const results = index.filter((r) => (!letter || r.letter === letter) && (!edition || r.edition === edition) && (!q || (r.title + " " + r.summary + " " + r.text).toLowerCase().includes(q.toLowerCase())));
  const letters = Array.from(new Set(index.map((r) => `${r.letter}|${r.kicker}`))).map((x) => x.split("|"));

  return (
    <div className="wrap">
      <header className="edition-head">
        <p className="kicker">The archive</p>
        <h1 className="headline">Every edition, every section</h1>
        <p className="standfirst">Search by subject, character or phrase. Filter by section or edition. Everything is dated, and nothing is quietly rewritten after publication.</p>
      </header>
      <section className="sec">
        <div className="sec-head"><span className="n">№</span><h2>Editions</h2></div>
        <div className="story-grid">
          {editions.map((e) => (
            <Link key={e.number} className="story-card" to={`/dispatch/${e.number}`}>
              <div className="k">No. {e.number} · {e.dateLabel}{e.status === "draft" ? " · draft edition" : ""}</div>
              <h3>{e.title}</h3>
              <p>{e.standfirst}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="sec">
        <div className="sec-head"><span className="n">?</span><h2>Search the paper</h2><span className="tag">{results.length} of {index.length} sections</span></div>
        <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
          <input type="search" placeholder="Search, e.g. dollar, Bev, Nvidia, turkey" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the archive" />
          <select value={letter} onChange={(e) => setLetter(e.target.value)} aria-label="Filter by section">
            <option value="">All sections</option>
            {letters.map(([l, k]) => <option key={l} value={l}>{l}. {k}</option>)}
          </select>
          <select value={edition} onChange={(e) => setEdition(e.target.value)} aria-label="Filter by edition">
            <option value="">All editions</option>
            {editions.map((e) => <option key={e.number} value={e.number}>No. {e.number}</option>)}
          </select>
        </form>
        <ul className="results">
          {results.map((r) => (
            <li key={r.slug}>
              <div className="k">No. {r.edition} · {r.letter}. {r.kicker} · {r.date}</div>
              <h3><Link to={`/stories/${r.slug}`}>{r.title}</Link></h3>
              <p>{highlight(q ? r.text : r.summary, q)}</p>
            </li>
          ))}
          {results.length === 0 ? <li><p>Nothing round the back for that. Try a character's name, or a shorter word.</p></li> : null}
        </ul>
      </section>
    </div>
  );
}
