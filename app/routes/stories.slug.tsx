import type { Route } from "./+types/stories.slug";
import { data, Link } from "react-router";
import { getStoryBySlug, neighbours } from "~/lib/content";
import { pageMeta } from "~/lib/meta";

export function loader({ params }: Route.LoaderArgs) {
  if (!getStoryBySlug(params.slug)) throw data("Not found", { status: 404 });
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const s = getStoryBySlug(params.slug);
  if (!s) return [{ title: "Not this gate · The Backyard Dispatch" }];
  return pageMeta({ title: `${s.section.headline ?? s.section.title} · The Backyard Dispatch No. ${s.edition.number}`, description: s.section.summary ?? s.edition.standfirst, path: `/stories/${s.slug}`, image: s.edition.ogImage, type: "article", published: s.edition.date });
}

export default function Story({ params }: Route.ComponentProps) {
  const story = getStoryBySlug(params.slug)!;
  const { prev, next } = neighbours(story);
  const { section, edition, Component } = story;
  return (
    <article className="wrap">
      <header className="edition-head">
        <div className="meta"><Link to={`/dispatch/${edition.number}`}>No. {edition.number}</Link> · {edition.dateLabel} · Section {section.letter}</div>
        <p className="kicker">{section.kicker ?? section.title}</p>
        <h1 className="headline">{section.headline ?? section.title}</h1>
        {section.byline ? <p className="byline">{section.byline}</p> : null}
      </header>
      <div className="prose sec" style={{ maxWidth: "none" }}>
        <Component />
      </div>
      <nav className="story-nav" aria-label="Other sections">
        <span>{prev ? <Link to={`/stories/${prev.slug}`}>← {prev.section.letter}. {prev.section.title}</Link> : <Link to={`/dispatch/${edition.number}`}>← Edition front</Link>}</span>
        <span>{next ? <Link to={`/stories/${next.slug}`}>{next.section.letter}. {next.section.title} →</Link> : <Link to="/dispatch/archive">Archive →</Link>}</span>
      </nav>
    </article>
  );
}
