/**
 * Content loader. Editions live in /content/editions/<number>/ as:
 *   edition.json  — metadata, hotspot map, ordered sections
 *   <slug>.mdx    — one file per section (front matter: title, kicker, byline, summary)
 * Everything is bundled at build time (import.meta.glob), so the site is fully static.
 */
import type { ComponentType } from "react";

export type Hotspot = {
  id: string;
  label: string;
  lat: number;
  lng: number;
  section: string;        // section slug this hotspot opens
  headline: string;
  summary: string;
  colour?: string;
  weight?: number;        // 1 = Britain-scale emphasis
};

export type SectionMeta = { slug: string; letter: string; title: string; tag?: string; kicker?: string; byline?: string; summary?: string; headline?: string; writer?: string; writerNote?: string };

export type EditionMeta = {
  number: string;         // "001"
  title: string;          // "The turkey got cheaper. Everything around it didn't."
  date: string;           // ISO
  dateLabel: string;      // "Friday 27 November 2026"
  standfirst: string;
  status: "draft" | "published";
  statusLabel?: string;
  heroImage: string;
  ogImage: string;
  numbers: { label: string; value: string; source: string }[];
  hotspots: Hotspot[];
  sections: SectionMeta[];
};

type MdxModule = { default: ComponentType<any>; frontmatter?: Record<string, unknown> };

const metaModules = import.meta.glob("../../content/editions/*/edition.json", { eager: true }) as Record<string, { default: EditionMeta }>;
const mdxModules = import.meta.glob("../../content/editions/*/*.mdx", { eager: true }) as Record<string, MdxModule>;
const rawModules = import.meta.glob("../../content/editions/*/*.mdx", { eager: true, query: "?raw", import: "default" }) as Record<string, string>;
const hearModules = import.meta.glob("../../content/editions/*/hear.json", { eager: true }) as Record<string, { default: Record<string, import("~/lib/programmes").HearMark> }>;

/** Verified "Hear it" marks for an edition (claim id or quote id → programme + timestamp). */
export function hearMarks(editionNumber: string): Record<string, import("~/lib/programmes").HearMark> {
  const key = Object.keys(hearModules).find((k) => editionNumberFromPath(k) === editionNumber);
  return key ? hearModules[key].default : {};
}
export function hearMark(id: string): import("~/lib/programmes").HearMark | undefined {
  for (const m of Object.values(hearModules)) { if (m.default[id]) return m.default[id]; }
  return undefined;
}

function editionNumberFromPath(p: string): string {
  const m = p.match(/editions\/([^/]+)\//);
  return m ? m[1] : "";
}

export function getEditions(): EditionMeta[] {
  return Object.values(metaModules)
    .map((m) => m.default)
    .sort((a, b) => (a.number < b.number ? 1 : -1));
}

export function getEdition(number: string): EditionMeta | null {
  return getEditions().find((e) => e.number === number) ?? null;
}

export function getLatestEdition(): EditionMeta {
  const all = getEditions();
  const published = all.filter((e) => e.status === "published");
  return (published[0] ?? all[0])!;
}

export type Story = { edition: EditionMeta; section: SectionMeta; Component: ComponentType<any>; slug: string; frontmatter: Record<string, unknown>; raw: string };

export function getStory(editionNumber: string, sectionSlug: string): Story | null {
  const edition = getEdition(editionNumber);
  if (!edition) return null;
  const section = edition.sections.find((s) => s.slug === sectionSlug);
  if (!section) return null;
  const key = Object.keys(mdxModules).find((k) => editionNumberFromPath(k) === editionNumber && k.endsWith(`/${sectionSlug}.mdx`));
  if (!key) return null;
  return { edition, section, Component: mdxModules[key].default, slug: `${editionNumber}-${sectionSlug}`, frontmatter: mdxModules[key].frontmatter ?? {}, raw: rawModules[key] ?? "" };
}

/** `/stories/:slug` where slug = `<edition>-<section>` */
export function getStoryBySlug(slug: string): Story | null {
  const m = slug.match(/^(\d{3})-(.+)$/);
  return m ? getStory(m[1], m[2]) : null;
}

export function getStories(editionNumber: string): Story[] {
  const edition = getEdition(editionNumber);
  if (!edition) return [];
  return edition.sections.map((s) => getStory(editionNumber, s.slug)).filter((s): s is Story => !!s);
}

export function neighbours(story: Story): { prev: Story | null; next: Story | null } {
  const all = getStories(story.edition.number);
  const i = all.findIndex((s) => s.slug === story.slug);
  return { prev: i > 0 ? all[i - 1] : null, next: i >= 0 && i < all.length - 1 ? all[i + 1] : null };
}

/** Plain-text index for the archive search (strips MDX tags and front matter). */
export type IndexEntry = { slug: string; edition: string; title: string; letter: string; kicker: string; summary: string; text: string; date: string };
export function searchIndex(): IndexEntry[] {
  const out: IndexEntry[] = [];
  for (const e of getEditions()) {
    for (const s of e.sections) {
      const story = getStory(e.number, s.slug);
      if (!story) continue;
      const text = story.raw
        .replace(/^---[\s\S]*?---/m, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\{[^}]*\}/g, " ")
        .replace(/[#*_`>|]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      out.push({ slug: story.slug, edition: e.number, title: s.headline ?? s.title, letter: s.letter, kicker: s.kicker ?? s.title, summary: s.summary ?? "", text, date: e.date });
    }
  }
  return out;
}
