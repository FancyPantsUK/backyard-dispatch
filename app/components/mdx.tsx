/**
 * The editorial furniture that MDX sections use. Keep names stable: content files depend on them.
 *   <Verified who where src>quote</Verified>   — a line matched to a programme recording
 *   <Panel who tag red?>…</Panel>              — new writing in a character's voice (always labelled)
 *   <Pull by>quote</Pull>                      — pull quote
 *   <Card who title verdict red?> <Row k>…</Row> </Card> — thesis tracker card
 *   <Scoreboard> <Entry who what where kind status pill>…</Entry> </Scoreboard>
 *   <Brief title src>…</Brief>                 — news-in-brief item (inside <Briefs>)
 *   <Listings> <Listing t m href badge/> </Listings>
 *   <Numbers rows/>                            — the fortnight-in-numbers table
 *   <Note>…</Note>                             — source note
 */
import type { ReactNode } from "react";

export function Verified({ who, where, src, children }: { who: string; where?: string; src?: string; children: ReactNode }) {
  return (
    <div className="verified">
      <div className="who">{who}{where ? <i>{where}</i> : null}</div>
      <blockquote>{children}</blockquote>
      {src ? <div className="src">{src}</div> : null}
    </div>
  );
}

export function Panel({ who, tag, red, children }: { who: string; tag?: string; red?: boolean; children: ReactNode }) {
  return (
    <aside className={`panel${red ? " red" : ""}`} aria-label={`${who}, new writing in character`}>
      <div className="who">{who}{tag ? <i>{tag}</i> : null}</div>
      <p>{children}</p>
    </aside>
  );
}

export function Pull({ by, children }: { by?: string; children: ReactNode }) {
  return (
    <div className="pull">{children}{by ? <small>{by}</small> : null}</div>
  );
}

export function Tracker({ children }: { children: ReactNode }) {
  return <div className="tracker">{children}</div>;
}
export function Card({ who, title, verdict, verdictKind, red, wide, children }: { who: string; title: string; verdict?: string; verdictKind?: "open" | "supported" | "challenged"; red?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`card${red ? " red" : ""}`} style={wide ? { gridColumn: "1 / -1" } : undefined}>
      <div className="who">{who}</div>
      <h4>{title}</h4>
      <dl>{children}</dl>
      {verdict ? <span className={`verdict ${verdictKind ?? "open"}`}>{verdict}</span> : null}
    </div>
  );
}
export function Row({ k, children }: { k: string; children: ReactNode }) {
  return (<><dt>{k}</dt><dd>{children}</dd></>);
}

export function Scoreboard({ children }: { children: ReactNode }) {
  return (
    <table className="score">
      <thead><tr><th>Who</th><th>What was said</th><th>Where · when</th><th>Kind</th><th>Status now</th></tr></thead>
      <tbody>{children}</tbody>
    </table>
  );
}
export function Entry({ who, what, where, kind, status, pill, children }: { who: string; what: string; where: string; kind: string; status: string; pill?: "right" | "wrong" | "early" | "banter"; children?: ReactNode }) {
  return (
    <tr>
      <td><b>{who}</b></td>
      <td>{what}</td>
      <td>{where}</td>
      <td><span className={`pill ${kind.toLowerCase().includes("banter") || kind.toLowerCase().includes("life") ? "banter" : "early"}`}>{kind}</span></td>
      <td><span className={`pill ${pill ?? "early"}`}>{status}</span> {children}</td>
    </tr>
  );
}

export function Briefs({ children }: { children: ReactNode }) { return <div className="briefs">{children}</div>; }
export function Brief({ title, src, children }: { title: string; src?: string; children: ReactNode }) {
  return (<div className="brief"><h4>{title}</h4><p>{children}</p>{src ? <p className="src">{src}</p> : null}</div>);
}

export function Listings({ children }: { children: ReactNode }) { return <div className="listings">{children}</div>; }
export function Listing({ t, m, href, badge, children }: { t: string; m?: string; href?: string; badge?: "free" | "members"; children?: ReactNode }) {
  return (
    <div className="listing">
      <div className="t">{href ? <a href={href} rel="noopener">{t}</a> : t}{badge ? <span className={`badge ${badge}`}>{badge}</span> : null}</div>
      {m ? <div className="m">{m}{children}</div> : children ? <div className="m">{children}</div> : null}
    </div>
  );
}

export function Numbers({ rows, note }: { rows: { label: string; value: string; source?: string }[]; note?: string }) {
  return (
    <>
      <table className="numbers"><tbody>{rows.map((r) => <tr key={r.label}><td>{r.label}</td><td><b>{r.value}</b></td></tr>)}</tbody></table>
      {note ? <p className="note">{note}</p> : null}
    </>
  );
}

export function Note({ children }: { children: ReactNode }) { return <p className="note">{children}</p>; }
export function Cols({ children }: { children: ReactNode }) { return <div className="cols">{children}</div>; }
export function Cols3({ children }: { children: ReactNode }) { return <div className="cols-3">{children}</div>; }
export function Col({ children }: { children: ReactNode }) { return <div>{children}</div>; }

export const mdxComponents = { Verified, Panel, Pull, Tracker, Card, Row, Scoreboard, Entry, Briefs, Brief, Listings, Listing, Numbers, Note, Cols, Cols3, Col };
