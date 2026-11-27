import type { Config } from "@react-router/dev/config";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * THE BACKYARD DISPATCH — static publication.
 * No runtime server: every public page is pre-rendered to HTML at build time (ssr:false + prerender),
 * so article pages are indexable and shareable, and the site deploys as plain static files.
 * Editions are discovered from content/editions/<number>/edition.json.
 */
function editionPaths(): string[] {
  const root = join(process.cwd(), "content", "editions");
  const paths: string[] = [];
  for (const dir of readdirSync(root, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const meta = JSON.parse(readFileSync(join(root, dir.name, "edition.json"), "utf8")) as { number: string; sections: { slug: string }[] };
    paths.push(`/dispatch/${meta.number}`);
    for (const s of meta.sections) paths.push(`/stories/${meta.number}-${s.slug}`);
  }
  return paths;
}

export default {
  ssr: false,
  async prerender() {
    return ["/", "/dispatch", "/dispatch/archive", "/about", "/404", ...editionPaths()];
  },
} satisfies Config;
