import { lazy, Suspense, useState } from "react";
import { Link } from "react-router";
import type { EditionMeta, Hotspot } from "~/lib/content";
import { useGlobeSupport } from "./useGlobeSupport";
import { GlobeFallback } from "./GlobeFallback";

// WebGL bundle is loaded lazily and only when the client supports it.
const GlobeScene = lazy(() => import("./GlobeScene").then((m) => ({ default: m.GlobeScene })));

export function GlobeHero({ edition }: { edition: EditionMeta }) {
  const support = useGlobeSupport();
  const [selectedId, setSelected] = useState<string | null>(null);
  const [hoveredId, setHovered] = useState<string | null>(null);
  const spots = edition.hotspots;
  const selected = spots.find((s) => s.id === selectedId) ?? null;
  const hovered = spots.find((s) => s.id === hoveredId) ?? null;
  const fallbackReason = !support.ready ? "Loading the globe…" : !support.webgl ? "WebGL is not available here, so the globe is still." : support.reducedMotion ? "Reduced motion is on, so the globe is still." : "Data saver is on, so the globe is still.";

  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="copy">
        <div className="edition-no">No. {edition.number} · {edition.dateLabel}</div>
        <h2 id="hero-title">{edition.title}</h2>
        <p>{edition.standfirst}</p>
        <div className="actions">
          <Link className="btn" to={`/dispatch/${edition.number}`}>Read the edition</Link>
          <Link className="btn ghost" to="/dispatch/archive">Archive &amp; search</Link>
        </div>
        <div className="hotspot-list" role="group" aria-label="Datelines in this edition">
          {spots.map((s) => (
            <button key={s.id} type="button" aria-pressed={selectedId === s.id} onClick={() => setSelected(selectedId === s.id ? null : s.id)}>{s.label}</button>
          ))}
        </div>
      </div>

      <div className="globe-stage">
        {support.wantsGlobe ? (
          <Suspense fallback={<GlobeFallback spots={spots} reason="Loading the globe…" onSelect={setSelected} selectedId={selectedId} />}>
            <GlobeScene spots={spots} selectedId={selectedId} hoveredId={hoveredId} onSelect={setSelected} onHover={setHovered} />
          </Suspense>
        ) : (
          <GlobeFallback spots={spots} reason={fallbackReason} onSelect={setSelected} selectedId={selectedId} />
        )}
        {(selected ?? hovered) && (
          <Preview spot={(selected ?? hovered)!} edition={edition} pinned={!!selected} onClose={() => setSelected(null)} />
        )}
      </div>
    </section>
  );
}

function Preview({ spot, edition, pinned, onClose }: { spot: Hotspot; edition: EditionMeta; pinned: boolean; onClose: () => void }) {
  const section = edition.sections.find((s) => s.slug === spot.section);
  return (
    <aside className="preview" aria-live="polite">
      <div className="where">{spot.label} · {section ? `${section.letter}. ${section.title}` : ""}</div>
      <h3>{spot.headline}</h3>
      <p>{spot.summary}</p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn" to={`/stories/${edition.number}-${spot.section}`}>Read</Link>
        {pinned ? <button type="button" className="btn ghost" onClick={onClose}>Close</button> : null}
      </div>
    </aside>
  );
}
