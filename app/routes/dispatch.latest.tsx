import type { Route } from "./+types/dispatch.latest";
import { getLatestEdition } from "~/lib/content";
import { EditionPage } from "~/components/EditionPage";
import { pageMeta } from "~/lib/meta";

export function meta(_: Route.MetaArgs) {
  const e = getLatestEdition();
  return pageMeta({ title: `${e.title} | The Backyard Dispatch No. ${e.number}`, description: e.standfirst, path: "/dispatch", image: e.ogImage, type: "article", published: e.date });
}

export default function Latest() {
  return <EditionPage edition={getLatestEdition()} />;
}
