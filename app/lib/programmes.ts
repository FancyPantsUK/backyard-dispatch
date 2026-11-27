/**
 * Public destinations for Backyard Radio programmes referenced in the paper.
 * Only entries present in the station's release ledger are listed; anything members-only or station-only
 * has no `url` and the paper says so instead of linking. Never add a link that is not released.
 */
export type Programme = { key: string; show: string; episode: string; title?: string; url?: string; access: "free" | "members" | "station"; song?: { title: string; url: string } };

export const PROGRAMMES: Programme[] = [
  { key: "talk-005", show: "Backyard Talk", episode: "Episode 005", title: "After December", url: "https://www.youtube.com/watch?v=0FfeXmvJ3_A", access: "free" },
  { key: "talk-004", show: "Backyard Talk", episode: "Episode 004", title: "The Jaws and the Pipes", url: "https://www.youtube.com/watch?v=jdgq89GHZjQ", access: "free" },
  { key: "talk-003", show: "Backyard Talk", episode: "Episode 003", title: "The Pressure and the Pipes", url: "https://www.youtube.com/watch?v=zB6r1qztdrU", access: "free" },
  { key: "talk-001", show: "Backyard Talk", episode: "Episode 001", title: "Somebody Will Storm Out", url: "https://www.youtube.com/watch?v=dASn_jxlkrg", access: "free" },
  { key: "cobras-003", show: "5COBRAS", episode: "EP 003", title: "Not Ready Yet", url: "https://www.youtube.com/watch?v=9cu_UzdjDRA", access: "free", song: { title: "Till the Rules Say Ready", url: "https://www.youtube.com/watch?v=aQDo0sSKTO4" } },
  { key: "cobras-002", show: "5COBRAS", episode: "EP 002", title: "Two Seasons, One Chair", url: "https://www.youtube.com/watch?v=VWySsWEiCtU", access: "free" },
  { key: "cobras-001", show: "5COBRAS", episode: "EP 001", title: "Summer's Last Orders", url: "https://www.youtube.com/watch?v=49oUzskrXPE", access: "free" },
  { key: "cobras-2026-11-20", show: "5COBRAS", episode: "Edition of 20 November", access: "members" },
  { key: "aishow-003", show: "The AI Show", episode: "EP 003", title: "Who's Wrong, the Tape or the Analysts?", url: "https://www.youtube.com/watch?v=yhncDfemH3w", access: "free", song: { title: "Step Three", url: "https://www.youtube.com/watch?v=FwaRDCSAQJY" } },
  { key: "aishow-002", show: "The AI Show", episode: "EP 002", title: "Who Catches the Knife?", url: "https://www.youtube.com/watch?v=l6yCRyY5bX8", access: "free" },
  { key: "aishow-001", show: "The AI Show", episode: "EP 001", title: "AI Boom or Hedge Fund Bust?", url: "https://www.youtube.com/watch?v=haVZehDDxrk", access: "free" },
  { key: "crimewatch-003", show: "Backyard Crime Watch", episode: "EP 003", title: "Palaces Don't Have Spelling Mistakes", url: "https://www.youtube.com/watch?v=yaEe5Bouq78", access: "free", song: { title: "Mallet and a Chisel", url: "https://www.youtube.com/watch?v=Xf3ZRGe6mho" } },
  { key: "crimewatch-002", show: "Backyard Crime Watch", episode: "EP 002", title: "Real Police Don't Say Violations", url: "https://www.youtube.com/watch?v=iFAGBYx2M7s", access: "free" },
  { key: "crimewatch-001", show: "Backyard Crime Watch", episode: "EP 001", title: "Too Well Dressed for Fishermen", url: "https://www.youtube.com/watch?v=0gz42rY2H-A", access: "free" },
  { key: "rants-003", show: "Backyard Rants", episode: "Episode 003", title: "Who's Doing the Turkey?", access: "station" },
];

export const SONGS = [
  { title: "Wrong Way Dollar", url: "https://www.youtube.com/watch?v=J5WfKhram7w" },
  { title: "Which Jaw Moves", url: "https://www.youtube.com/watch?v=j_vxVHSoJYQ" },
  { title: "Eight Call Options", url: "https://www.youtube.com/watch?v=36YvcqCLcR8" },
  { title: "Not at That Price", url: "https://www.youtube.com/watch?v=i455C0LRueY" },
  { title: "What's the Ticker?", url: "https://www.youtube.com/watch?v=mjiudnbe0-0" },
  { title: "Respect the Read", url: "https://www.youtube.com/watch?v=B-f5YBLYCRs" },
];

export function programme(key: string): Programme | undefined {
  return PROGRAMMES.find((p) => p.key === key);
}

/** A verified deep link: the published video opened at the second the passage begins. */
export type HearMark = { programme: string; t?: number; status: "verified" | "episode-only" | "unavailable"; note?: string; ref?: string };

export function youtubeAt(url: string, t?: number): string {
  if (!t || t <= 0) return url;
  const u = new URL(url);
  u.searchParams.set("t", `${Math.floor(t)}s`);
  return u.toString();
}

export function mmss(t: number): string {
  const s = Math.floor(t);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}
