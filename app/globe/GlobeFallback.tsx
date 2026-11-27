import type { Hotspot } from "~/lib/content";

/** No-WebGL / reduced-motion / pre-render view: the night-side texture as a still, with the hotspots plotted on it. */
export function GlobeFallback({ spots, reason, onSelect, selectedId }: { spots: Hotspot[]; reason: string; onSelect: (id: string) => void; selectedId: string | null }) {
  return (
    <div className="fallback" aria-label="The Earth at night, with this edition's datelines marked.">
      <img src="/earth/2k/night.jpg" alt="" width={2048} height={1024} loading="eager" />
      {spots.map((s) => (
        <button key={s.id} type="button" className="fallback-dot" aria-pressed={selectedId === s.id} aria-label={s.label}
          style={{ left: `${((s.lng + 180) / 360) * 100}%`, top: `${((90 - s.lat) / 180) * 100}%`, background: s.colour ?? "#da181d" }}
          onClick={() => onSelect(s.id)} />
      ))}
      <div className="tooltip" style={{ left: "50%", top: "97%", transform: "translate(-50%,0)" }}>{reason}</div>
    </div>
  );
}
