export const SITE = {
  name: "The Backyard Dispatch",
  url: "https://backyard-dispatch.vercel.app",
  tagline: "Markets Without the Manners.",
  strap: "Real stories. Unfiltered opinions. Characters with absolutely no intention of behaving.",
  homeTitle: "The Backyard Dispatch | Markets Without the Manners",
  homeDescription: "Money, power, culture and real life — reported from the Backyard with sharp opinions, familiar faces and absolutely no guarantee of good behaviour.",
  ogImage: "/brand/og-card.jpg",
  ogImageAlt: "Get Round the Back. The Backyard Dispatch, from Backyard Radio.",
  /** Backyard Radio's existing public live player (the station edge). Dispatch only links to it. */
  livePlayer: "https://2-31-125-83.sslip.io/player",
};

/**
 * Social-sharing metadata for every page: Open Graph, Twitter/X card, canonical.
 * Promotional only — titles and excerpts are the editorial headline and standfirst, never source lists,
 * provenance, status notes or anything internal. Verified against the built HTML in build/client.
 */
export function pageMeta({ title, description, path, image, imageAlt, type = "website", published, section }: { title: string; description: string; path: string; image?: string; imageAlt?: string; type?: "website" | "article"; published?: string; section?: string }) {
  const url = SITE.url + path;
  const img = SITE.url + (image ?? SITE.ogImage);
  const desc = clean(description);
  const out: Record<string, string>[] = [
    { title },
    { name: "description", content: desc },
    { property: "og:site_name", content: SITE.name },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: desc },
    { property: "og:url", content: url },
    { property: "og:image", content: img },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt ?? SITE.ogImageAlt },
    { property: "og:locale", content: "en_GB" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: desc },
    { name: "twitter:image", content: img },
    { name: "twitter:image:alt", content: imageAlt ?? SITE.ogImageAlt },
    { tagName: "link", rel: "canonical", href: url },
  ];
  if (published) out.push({ property: "article:published_time", content: published });
  if (section) out.push({ property: "article:section", content: section });
  if (type === "article") out.push({ property: "article:author", content: "Backyard Radio" });
  return out;
}

/** Collapse whitespace and keep excerpts to a length the platforms show in full. */
export function clean(s: string, max = 200): string {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 120)) + "…";
}
