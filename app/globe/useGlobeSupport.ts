import { useEffect, useState } from "react";

export type GlobeSupport = { ready: boolean; webgl: boolean; reducedMotion: boolean; saveData: boolean; wantsGlobe: boolean };

/**
 * Decides, on the client only, whether the WebGL globe should mount.
 * Pre-rendered HTML always ships the static fallback first; the globe is hydrated in when supported.
 */
export function useGlobeSupport(): GlobeSupport {
  const [state, setState] = useState<GlobeSupport>({ ready: false, webgl: false, reducedMotion: false, saveData: false, wantsGlobe: false });
  useEffect(() => {
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch { webgl = false; }
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const reducedMotion = !!mq?.matches;
    const saveData = !!(navigator as any).connection?.saveData;
    const apply = (rm: boolean) => setState({ ready: true, webgl, reducedMotion: rm, saveData, wantsGlobe: webgl && !rm && !saveData });
    apply(reducedMotion);
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq?.addEventListener?.("change", onChange);
    return () => mq?.removeEventListener?.("change", onChange);
  }, []);
  return state;
}
