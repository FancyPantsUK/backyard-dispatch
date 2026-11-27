import type { Route } from "./+types/home";
import { Link } from "react-router";
import { getLatestEdition, getStories } from "~/lib/content";
import { GlobeHero } from "~/globe/GlobeHero";
import { pageMeta } from "~/lib/meta";

export function meta(_: Route.MetaArgs) {
  const e = getLatestEdition();
  return pageMeta({ title: "The Backyard Dispatch · Markets Without the Manners", description: e.standfirst, path: "/", image: e.ogImage });
}

export default function Home() {
  const edition = getLatestEdition();
  const stories = getStories(edition.number);
  return (
    <>
      <GlobeHero edition={edition} />
      <section className="wrap sec">
        <div className="sec-head"><span className="n">№{edition.number}</span><h2>In this edition</h2><span className="tag">{edition.dateLabel}{edition.status === "draft" ? " · draft for the owner" : ""}</span></div>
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
