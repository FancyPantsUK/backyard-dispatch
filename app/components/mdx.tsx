/**
 * Editorial furniture used by the MDX sections. Keep names stable: content files depend on them.
 *
 *   <Verified who where hear>quote</Verified>      — a line matched to a programme recording; `hear` = programme key
 *                                                    (public link shown when released). Script references stay in the
 *                                                    station's research ledger, never on the page.
 *   <Panel who tag red?>…</Panel>                   — a character writing in these pages
 *   <Pull by>quote</Pull>                           — pull quote
 *   <Thesis who claim said when where horizon status statusKind hear>
 *      <Said>…</Said> <Since><T d="19 Nov">…</T></Since> <Next>…</Next> <Verdict>…</Verdict>
 *   </Thesis>                                       — Thesis Tracker entry
 *   <Scoreboard><Call id who what where when horizon kind status pill hear>what happened</Call></Scoreboard>
 *   <Brief title src>…</Brief> (inside <Briefs>) · <Listings><Listing …/></Listings> · <Numbers rows note/> · <Note>
 *   <Cols><Col>…</Col><Col>…</Col></Cols> · <Figure src alt caption credit/>
 */
import type { ReactNode } from "react";
import { castFor } from "~/lib/cast";
import { programme, youtubeAt, mmss } from "~/lib/programmes";
import { hearMark } from "~/lib/content";
import { SITE } from "~/lib/meta";

/* ---------- character marks ---------- */
export function Mark({ who, size = "m" }: { who: string; size?: "s" | "m" | "l" }) {
  const c = castFor(who);
  if (c?.portrait) return <img className={`mark mark-${size}`} src={c.portrait} alt="" width={48} height={48} />;
  return <span className={`mark mark-${size} tone-${c?.tone ?? "ink"}`} aria-hidden="true">{c?.initials ?? who.slice(0, 1)}</span>;
}
export function Byline({ who, note }: { who: string; note?: string }) {
  const c = castFor(who);
  return (
    <p className="byline person">
      <Mark who={who} size="s" />
      <span><b>{c?.name ?? who}</b>{c ? <i> · {c.role}</i> : null}{note ? <i> · {note}</i> : null}</span>
    </p>
  );
}

/* ---------- programme links ---------- */
/**
 * "Hear it" link. `k` is a programme key; `id` (optional) looks up a verified timestamp in the edition's hear.json.
 * With a verified timestamp the link reads "Hear it · 12:35" and opens the published video at that second (YouTube `t=`).
 * Without one it is a plain episode link, labelled as such. Members-only / station-only material never links.
 */
export function Hear({ k, id, label, short }: { k: string; id?: string; label?: string; short?: boolean }) {
  const mark = id ? hearMark(id) : undefined;
  const p = programme(mark?.programme ?? k);
  if (!p) return null;
  if (p.url) {
    if (mark?.status === "verified" && mark.t !== undefined) {
      return <a className="hear" href={youtubeAt(p.url, mark.t)} rel="noopener" target="_blank" title={`${p.show} ${p.episode}, from ${mmss(mark.t)}`}>{short ? "Hear it" : `Hear it · ${p.show} ${p.episode}`} · {mmss(mark.t)} ↗</a>;
    }
    return <a className="hear episode" href={p.url} rel="noopener" target="_blank" title={`${p.show} ${p.episode}, from the start (exact moment not yet verified)`}>{label ?? (short ? "Episode" : `${p.show} ${p.episode}`)} · from the start ↗</a>;
  }
  const access = p.access === "members" ? "members on demand" : "on the station";
  return <span className="hear muted">{short ? access : `${p.show} ${p.episode} · ${access}`}</span>;
}

/* ---------- quotes ---------- */
export function Verified({ who, where, hear, id, children }: { who: string; where?: string; hear?: string; id?: string; src?: string; children: ReactNode }) {
  return (
    <figure className="verified">
      <figcaption className="who"><Mark who={who.split(/[,·]/)[0]} size="s" /><span>{who}{where ? <i>{where}</i> : null}</span></figcaption>
      <blockquote>{children}</blockquote>
      <div className="vfoot"><span className="stamp">Matched to the recording</span>{hear ? <Hear k={hear} id={id} /> : null}</div>
    </figure>
  );
}

export function Panel({ who, tag, red, children }: { who: string; tag?: string; red?: boolean; children: ReactNode }) {
  const c = castFor(who);
  return (
    <aside className={`panel${red ? " red" : ""}`} aria-label={`${c?.name ?? who}, in character`}>
      <div className="who"><Mark who={who} /><span>{who}{tag ? <i>{tag}</i> : c ? <i>{c.role}</i> : null}</span></div>
      <p>{children}</p>
    </aside>
  );
}

export function Pull({ by, children }: { by?: string; children: ReactNode }) {
  return <div className="pull">{children}{by ? <small>{by}</small> : null}</div>;
}

/* ---------- Thesis Tracker ---------- */
type StatusKind = "open" | "supported" | "challenged" | "mixed";
export function Thesis({ who, claim, said, when, where, horizon, status, statusKind = "open", hear, id, red, children }: { who: string; claim: string; said?: string; when: string; where: string; horizon: string; status: string; statusKind?: StatusKind; hear?: string; id?: string; red?: boolean; children: ReactNode }) {
  return (
    <article className={`thesis${red ? " red" : ""}`}>
      <header className="t-head">
        <div className="t-who">{who}</div>
        <h4 className="t-claim">{claim}</h4>
        <dl className="t-meta">
          <div><dt>Said</dt><dd>{where}{when ? `, ${when}` : ""}</dd></div>
          <div><dt>Horizon</dt><dd>{horizon}</dd></div>
          <div><dt>Status</dt><dd><span className={`verdict ${statusKind}`}>{status}</span></dd></div>
        </dl>
        {hear ? <div className="t-hear"><Hear k={hear} id={id} /></div> : null}
      </header>
      <div className="t-body">{children}</div>
    </article>
  );
}
export function Said({ children }: { children: ReactNode }) { return <section className="t-sec"><h5>What was said</h5><div>{children}</div></section>; }
export function Since({ children }: { children: ReactNode }) { return <section className="t-sec"><h5>Since then</h5><ol className="timeline">{children}</ol></section>; }
export function T({ d, children }: { d: string; children: ReactNode }) { return <li><time>{d}</time><span>{children}</span></li>; }
export function Next({ children }: { children: ReactNode }) { return <section className="t-sec next"><h5>What comes next</h5><div>{children}</div></section>; }
export function Verdict({ children }: { children: ReactNode }) { return <section className="t-sec verdict-note"><h5>The Dispatch's reading</h5><div>{children}</div></section>; }

/* legacy tracker card (kept for older editions) */
export function Tracker({ children }: { children: ReactNode }) { return <div className="tracker">{children}</div>; }
export function Card({ who, title, verdict, verdictKind, red, wide, children }: { who: string; title: string; verdict?: string; verdictKind?: StatusKind; red?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`card${red ? " red" : ""}`} style={wide ? { gridColumn: "1 / -1" } : undefined}>
      <div className="who">{who}</div><h4>{title}</h4><dl>{children}</dl>
      {verdict ? <span className={`verdict ${verdictKind ?? "open"}`}>{verdict}</span> : null}
    </div>
  );
}
export function Row({ k, children }: { k: string; children: ReactNode }) { return (<><dt>{k}</dt><dd>{children}</dd></>); }

/* ---------- Scoreboard ---------- */
type Pill = "right" | "wrong" | "early" | "banter" | "holding";
export function Scoreboard({ children }: { children: ReactNode }) { return <div className="scoreboard">{children}</div>; }
export function Call({ id, who, what, where, when, horizon, kind, status, pill = "early", hear, children }: { id: string; who: string; what: string; where: string; when: string; horizon: string; kind: string; status: string; pill?: Pill; hear?: string; children?: ReactNode }) {
  const banter = /banter|life/i.test(kind);
  return (
    <article className={`call ${banter ? "banter" : "research"}`} id={id}>
      <header>
        <div className="c-who"><Mark who={who.replace(/\(.*\)/, "").trim()} size="s" /><span>{who}</span><span className={`kind ${banter ? "banter" : "research"}`}>{kind}</span></div>
        <p className="c-what">{what}</p>
      </header>
      <dl className="c-meta">
        <div><dt>Source</dt><dd>{where}{hear ? <> · <Hear k={hear} id={id} short /></> : null}</dd></div>
        <div><dt>Date</dt><dd>{when}</dd></div>
        <div><dt>Horizon</dt><dd>{horizon}</dd></div>
        <div><dt>Status</dt><dd><span className={`pill ${pill}`}>{status}</span></dd></div>
      </dl>
      {children ? <p className="c-since"><b>What's happened:</b> {children}</p> : null}
      <a className="c-id" href={`#${id}`} aria-label={`Permalink to call ${id}`}>{id}</a>
    </article>
  );
}
/* legacy table entry */
export function Entry({ who, what, where, kind, status, pill, children }: { who: string; what: string; where: string; kind: string; status: string; pill?: Pill; children?: ReactNode }) {
  return <Call id={`${who}-${where}`.replace(/\W+/g, "-").toLowerCase()} who={who} what={what} where={where} when="" horizon="" kind={kind} status={status} pill={pill}>{children}</Call>;
}

/* ---------- briefs, listings, numbers ---------- */
export function Briefs({ children }: { children: ReactNode }) { return <div className="briefs">{children}</div>; }
export function Brief({ title, src, children }: { title: string; src?: string; children: ReactNode }) {
  return (<div className="brief"><h4>{title}</h4><p>{children}</p>{src ? <p className="src">{src}</p> : null}</div>);
}
export function Listings({ children }: { children: ReactNode }) { return <div className="listings">{children}</div>; }
export function Listing({ t, m, href, badge, children }: { t: string; m?: string; href?: string; badge?: "free" | "members"; children?: ReactNode }) {
  return (
    <div className="listing">
      <div className="t">{href ? <a href={href} rel="noopener" target="_blank">{t}</a> : t}{badge ? <span className={`badge ${badge}`}>{badge}</span> : null}</div>
      {m ? <div className="m">{m}{children}</div> : children ? <div className="m">{children}</div> : null}
    </div>
  );
}
export function Numbers({ rows, note }: { rows: { label: string; value: string; source?: string }[]; note?: string }) {
  return (<><table className="numbers"><tbody>{rows.map((r) => <tr key={r.label}><td>{r.label}</td><td><b>{r.value}</b></td></tr>)}</tbody></table>{note ? <p className="note">{note}</p> : null}</>);
}
export function Note({ children }: { children: ReactNode }) { return <p className="note">{children}</p>; }
export function Cols({ children }: { children: ReactNode }) { return <div className="cols">{children}</div>; }
export function Cols3({ children }: { children: ReactNode }) { return <div className="cols-3">{children}</div>; }
export function Col({ children }: { children: ReactNode }) { return <div>{children}</div>; }
export function Figure({ src, alt, caption, credit, width, height }: { src: string; alt: string; caption?: string; credit?: string; width?: number; height?: number }) {
  return (<figure className="fig"><img src={src} alt={alt} width={width} height={height} loading="lazy" />{caption || credit ? <figcaption>{caption}{credit ? <span className="credit"> {credit}</span> : null}</figcaption> : null}</figure>);
}

/** Link to Backyard Radio's existing public live player (no player or stream of our own). */
export function ListenLive() {
  return <p className="listen-live-cta"><a className="btn" href={SITE.livePlayer} target="_blank" rel="noopener">Listen live to Backyard Radio ↗</a></p>;
}

export const mdxComponents = { ListenLive, Mark, Byline, Hear, Verified, Panel, Pull, Thesis, Said, Since, T, Next, Verdict, Tracker, Card, Row, Scoreboard, Call, Entry, Briefs, Brief, Listings, Listing, Numbers, Note, Cols, Cols3, Col, Figure };
