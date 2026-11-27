/**
 * The Backyard cast as the paper presents them. Portraits exist only for Paco and Fernando (crops of the owner-approved
 * Backyard Studio 2 composition, see docs/PROVENANCE.md); everyone else has a typographic mark: initials on a
 * brand-coloured tile. When more portraits are approved, add `portrait: "/cast/<file>"` and the components pick it up.
 */
export type Cast = { name: string; role: string; seat: string; initials: string; tone: "red" | "paper" | "ink"; portrait?: string; aliases?: string[] };

export const CAST: Cast[] = [
  { name: "Deacon \"Low Beam\" Moss", role: "Editor", seat: "The editor's chair", initials: "D", tone: "red", aliases: ["Deacon", "Deacon's note"] },
  { name: "Moneypenny", role: "Facts and the record", seat: "On the record", initials: "M", tone: "paper" },
  { name: "Jerry B", role: "The trader's seat", seat: "The trader's seat", initials: "JB", tone: "ink" },
  { name: "Paco", role: "The plumbing", seat: "The plumbing", initials: "P", tone: "ink", portrait: "/cast/paco.webp" },
  { name: "Fernando", role: "High Society · the Shopping List", seat: "High Society", initials: "F", tone: "ink", portrait: "/cast/fernando.webp" },
  { name: "Valentina", role: "High Society · the Shopping List", seat: "High Society", initials: "V", tone: "ink" },
  { name: "Alice", role: "Backyard Talk", seat: "Backyard Talk", initials: "A", tone: "ink" },
  { name: "Wade", role: "Backyard Talk", seat: "Backyard Talk", initials: "W", tone: "ink" },
  { name: "Jessica", role: "The AI Show", seat: "The AI Show", initials: "J", tone: "ink" },
  { name: "Aunt Sally", role: "Backyard News Network", seat: "Across the fence", initials: "AS", tone: "paper", aliases: ["Blondie"] },
  { name: "Shaz", role: "The Rant Wall", seat: "The Rant Wall", initials: "S", tone: "red" },
  { name: "Gav", role: "The Rant Wall · Glasgow", seat: "The Rant Wall", initials: "G", tone: "red" },
  { name: "Kev", role: "The Rant Wall · Liverpool", seat: "The Rant Wall", initials: "K", tone: "red" },
  { name: "Bev", role: "The Rant Wall", seat: "The Rant Wall", initials: "B", tone: "red" },
  { name: "Malcolm", role: "The Rant Wall · Bolton", seat: "The Rant Wall", initials: "Mc", tone: "red" },
];

export function castFor(who: string): Cast | undefined {
  const w = who.trim().toLowerCase();
  return CAST.find((c) => c.name.toLowerCase() === w || c.name.toLowerCase().startsWith(w) || (c.aliases ?? []).some((a) => a.toLowerCase() === w) || w.startsWith(c.name.toLowerCase()));
}
