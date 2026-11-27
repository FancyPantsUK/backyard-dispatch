import type { Route } from "./+types/home";
import { Link } from "react-router";
import { getLatestEdition, getStories } from "~/lib/content";
import { GlobeHero } from "~/globe/GlobeHero";
import { pageMeta, SITE } from "~/lib/meta";
import { PROGRAMMES } from "~/lib/programmes";

export function meta(_: Route.MetaArgs) {
  return pageMeta({ title: SITE.homeTitle, description: SITE.homeDescription, path: "/" });
}

export default function Home() {
  const edition = getLatestEdition();
  const stories = getStories(edition.number);
  const released = PROGRAMMES.filter((p) => p.url).slice(0, 4);
  return (
    <>
      <GlobeHero edition={edition} />
      <div className="wrap">
        <div className="station-strip">
          <b>From Backyard Radio</b>
          <span>Latest released programmes:</span>
          {released.map((p) => <a key={p.key} href={p.url} rel="noopener" target="_blank">{p.show} {p.episode} ↗</a>)}
          <Link to={`/dispatch/${edition.number}#coming-round-the-back`}>All listings</Link>
        </div>
      </div>
      <section className="wrap sec">
        <div className="sec-head"><span className="n">№{edition.number}</span><h2>In this edition</h2><span className="tag">{edition.dateLabel}</span><p className="lede">{SITE.strap}</p></div>
        <div className="story-grid">
          {stories.map((s) => (
            <Link key={s.slug} className="story-card" to={`/stories/${s.slug}`}>
              <div className="k">{s.section.letter} · {s.section.title}</div>
              <h3>{s.section.headline}</h3>
              <p>{s.section.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
