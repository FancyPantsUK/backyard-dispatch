import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Earth } from "./Earth";
import { Hotspots } from "./Hotspots";
import { latLngToPosition } from "./latLng";
import type { Hotspot } from "~/lib/content";

const ROTATION_IDLE = 0.1;   // rad/s — the original idle spin
type ControlsRef = React.ComponentRef<typeof OrbitControls>;
// Original per-frame lerps (brake 0.12, resume 0.03 at ~60 fps) expressed per second.
const BRAKE_RATE = 7.5, RESUME_RATE = 1.8;

type SceneProps = { spots: Hotspot[]; selectedId: string | null; hoveredId: string | null; onSelect: (id: string | null) => void; onHover: (id: string | null) => void; };

/** Brakes the idle rotation when a spot is focused and eases the camera round to it, like the original InteractionManager. */
function Focus({ spots, selectedId, groupRef, rotationSpeed, controls }: { spots: Hotspot[]; selectedId: string | null; groupRef: React.RefObject<THREE.Group | null>; rotationSpeed: React.MutableRefObject<number>; controls: React.RefObject<ControlsRef | null> }) {
  const { camera } = useThree();
  const target = useRef<THREE.Vector3 | null>(null);
  useEffect(() => {
    const spot = spots.find((s) => s.id === selectedId);
    if (!spot || !groupRef.current) { target.current = null; return; }
    // World position of the marker right now (the group keeps rotating slightly while braking)
    const local = latLngToPosition(spot.lat, spot.lng, 1);
    target.current = local;
  }, [selectedId, spots, groupRef]);

  useFrame((_, delta) => {
    const want = selectedId ? 0 : ROTATION_IDLE;
    rotationSpeed.current += (want - rotationSpeed.current) * Math.min(1, delta * (selectedId ? BRAKE_RATE : RESUME_RATE));
    if (target.current && groupRef.current) {
      const world = target.current.clone().applyEuler(groupRef.current.rotation).normalize();
      const dist = camera.position.length();
      const goal = world.multiplyScalar(dist);
      camera.position.lerp(goal, Math.min(1, delta * 2.5));
      camera.lookAt(0, 0, 0);
      controls.current?.update();
    }
  });
  return null;
}

export function GlobeScene({ spots, selectedId, hoveredId, onSelect, onHover }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const rotationSpeed = useRef(ROTATION_IDLE);
  const controls = useRef<ControlsRef | null>(null);
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);
  useEffect(() => { setDpr([1, Math.min(window.devicePixelRatio || 1, 2)]); }, []);

  return (
    <Canvas
      flat   // no tone mapping, as in the original renderer; the shaders do their own tonemapping_fragment include
      dpr={dpr}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 25, near: 0.1, far: 100, position: [13.6, 5.7, 4.5] }}   // the original Camera.js direction (12,5,4), pulled back to ~15.4 so the atmosphere clears the frame
      onPointerMissed={() => onSelect(null)}
      style={{ background: "transparent" }}
      aria-label="Interactive globe. Each glowing point opens a story from the current edition."
    >
      <Suspense fallback={null}>
        <Earth rotationSpeed={rotationSpeed} groupRef={groupRef} dayColor="#2f6fd0" twilightColor="#da181d">
          <Hotspots spots={spots} selectedId={selectedId} hoveredId={hoveredId} onSelect={(id) => onSelect(id)} onHover={onHover} />
        </Earth>
        <Focus spots={spots} selectedId={selectedId} groupRef={groupRef} rotationSpeed={rotationSpeed} controls={controls} />
      </Suspense>
      <OrbitControls ref={controls} enableDamping enablePan={false} minDistance={6} maxDistance={20} enableZoom={true} />
    </Canvas>
  );
}
