import type { Route } from "./+types/dispatch.edition";
import { data } from "react-router";
import { getEdition } from "~/lib/content";
import { EditionPage } from "~/components/EditionPage";
import { pageMeta } from "~/lib/meta";

export function loader({ params }: Route.LoaderArgs) {
  const e = getEdition(params.edition);
  if (!e) throw data("Not found", { status: 404 });
  return { number: e.number };
}

export function meta({ params }: Route.MetaArgs) {
  const e = getEdition(params.edition);
  if (!e) return [{ title: "Not this gate | The Backyard Dispatch" }];
  return pageMeta({ title: `${e.title} | The Backyard Dispatch No. ${e.number}`, description: e.standfirst, path: `/dispatch/${e.number}`, image: e.ogImage, type: "article", published: e.date });
}

export default function EditionRoute({ params }: Route.ComponentProps) {
  const e = getEdition(params.edition)!;
  return <EditionPage edition={e} />;
}
