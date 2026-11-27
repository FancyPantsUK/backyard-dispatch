import { Link } from "react-router";
import type { EditionMeta } from "~/lib/content";
import { getStories } from "~/lib/content";

/** The full edition, all sections on one long page, each with an anchor and a permalink to its own story page. */
export function EditionPage({ edition }: { edition: EditionMeta }) {
  const stories = getStories(edition.number);
  return (
    <div className="wrap">
      <header className="edition-head">
        <div className="meta">No. {edition.number} · {edition.dateLabel}{edition.status === "draft" ? " · draft for the owner · not for distribution" : ""}</div>
        <p className="kicker">{edition.sections[0]?.kicker}</p>
        <h1 className="headline">{edition.title}</h1>
        <p className="standfirst">{edition.standfirst}</p>
        <p className="byline">Edited by <b>Deacon "Low Beam" Moss</b>. Facts checked by <b>Moneypenny</b>. Everything dated. Not investment advice, and the characters are ours.</p>
        <nav className="toc" aria-label="Sections in this edition">
          {edition.sections.map((s) => <a key={s.slug} href={`#${s.slug}`}>{s.letter}. {s.title}</a>)}
        </nav>
      </header>
      {stories.map(({ section, Component, slug }) => (
        <section key={slug} id={section.slug} className="sec">
          <div className="sec-head">
            <span className="n">{section.letter}</span>
            <h2>{section.title}</h2>
            <span className="tag">{section.tag} · <Link to={`/stories/${slug}`}>permalink</Link></span>
          </div>
          {section.letter !== "A" && section.headline && section.headline !== section.title ? <h3 className="headline" style={{ fontSize: "clamp(1.6rem,3.6vw,2.6rem)" }}>{section.headline}</h3> : null}
          {section.letter === "A" ? <h3 className="headline" style={{ fontSize: "clamp(1.8rem,4vw,3rem)" }}>{section.headline}</h3> : null}
          {section.byline ? <p className="byline">{section.byline}</p> : null}
          <div className="prose" style={{ maxWidth: "none" }}><Component /></div>
        </section>
      ))}
    </div>
  );
}
