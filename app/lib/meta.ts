export const SITE = { name: "The Backyard Dispatch", url: "https://backyard-dispatch.vercel.app", twitter: "" };

/** Open Graph + Twitter cards for every page. `url` is finalised once the owner approves the deployment domain. */
export function pageMeta({ title, description, path, image, type = "website", published }: { title: string; description: string; path: string; image?: string; type?: "website" | "article"; published?: string }) {
  const url = SITE.url + path;
  const img = SITE.url + (image ?? "/brand/grtb_landscape.png");
  const out: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { property: "og:site_name", content: SITE.name },
    { property: "og:type", content: type },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: img },
    { property: "og:locale", content: "en_GB" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: img },
    { tagName: "link", rel: "canonical", href: url },
  ];
  if (published) out.push({ property: "article:published_time", content: published });
  return out;
}
