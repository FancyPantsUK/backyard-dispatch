import type { Route } from "./+types/stories.slug";
import { data, Link } from "react-router";
import { getStoryBySlug, neighbours } from "~/lib/content";
import { pageMeta } from "~/lib/meta";
import { Byline } from "~/components/mdx";

export function loader({ params }: Route.LoaderArgs) {
  if (!getStoryBySlug(params.slug)) throw data("Not found", { status: 404 });
  return null;
}

export function meta({ params }: Route.MetaArgs) {
  const s = getStoryBySlug(params.slug);
  if (!s) return [{ title: "Not this gate | The Backyard Dispatch" }];
  const headline = s.section.headline ?? s.section.title;
  return pageMeta({
    title: `${headline} | The Backyard Dispatch`,
    description: s.section.summary ?? s.edition.standfirst,
    path: `/stories/${s.slug}`,
    image: s.edition.ogImage,
    type: "article",
    published: s.edition.date,
    section: s.section.title,
  });
}

export default function Story({ params }: Route.ComponentProps) {
  const story = getStoryBySlug(params.slug)!;
  const { prev, next } = neighbours(story);
  const { section, edition, Component } = story;
  return (
    <article className="wrap">
      <header className="edition-head">
        <div className="meta"><Link to={`/dispatch/${edition.number}`}>No. {edition.number}</Link> · {edition.dateLabel} · Section {section.letter}{edition.status === "draft" ? <span className="status">{edition.statusLabel ?? "Draft edition"}</span> : null}</div>
        <p className="kicker">{section.kicker ?? section.title}</p>
        <h1 className="headline">{section.headline ?? section.title}</h1>
        {section.writer ? <Byline who={section.writer} note={section.writerNote} /> : null}
        {section.byline ? <p className="byline">{section.byline}</p> : null}
      </header>
      <div className="prose story-body sec">
        <Component />
      </div>
      <nav className="story-nav" aria-label="Other sections">
        {prev ? <Link to={`/stories/${prev.slug}`}>← Previous · {prev.section.letter}<b>{prev.section.headline ?? prev.section.title}</b></Link> : <Link to={`/dispatch/${edition.number}`}>← Edition front<b>No. {edition.number}: {edition.title}</b></Link>}
        {next ? <Link className="next" to={`/stories/${next.slug}`}>Next · {next.section.letter} →<b>{next.section.headline ?? next.section.title}</b></Link> : <Link className="next" to="/dispatch/archive">The archive →<b>Every edition, every section</b></Link>}
      </nav>
    </article>
  );
}
