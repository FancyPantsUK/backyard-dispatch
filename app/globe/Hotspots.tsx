import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import coreVert from "./recovered/shaders/point.core.vert.glsl";
import coreFrag from "./recovered/shaders/point.core.frag.glsl";
import glowVert from "./recovered/shaders/point.glow.vert.glsl";
import glowFrag from "./recovered/shaders/point.glow.frag.glsl";
import haloVert from "./recovered/shaders/point.halo.vert.glsl";
import haloFrag from "./recovered/shaders/point.halo.frag.glsl";
import { latLngToPosition, MARKER_RADIUS } from "./latLng";
import type { Hotspot } from "~/lib/content";

/**
 * Port of MITBRAIN PointMarker.js + Points.js: a core orb, a back-side glow shell and a billboarded halo ring,
 * all additive, all driven by the original GLSL. Visual states (idle pulse / hover / selected / dimmed) follow
 * the original Points.update() numbers.
 */
const _white = new THREE.Color(0xffffff);
const coreGeo = new THREE.IcosahedronGeometry(0.05, 2);
const glowGeo = new THREE.SphereGeometry(0.12, 16, 16);
const haloGeo = new THREE.PlaneGeometry(0.36, 0.36);
const hitGeo = new THREE.SphereGeometry(0.18, 8, 8);

type MarkerProps = { spot: Hotspot; selected: boolean; hovered: boolean; anyActive: boolean; onSelect: (id: string) => void; onHover: (id: string | null) => void };

function Marker({ spot, selected, hovered, anyActive, onSelect, onHover }: MarkerProps) {
  const group = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const baseColor = useMemo(() => new THREE.Color(spot.colour ?? "#da181d"), [spot.colour]);
  const phase = useMemo(() => Math.random() * Math.PI * 2, []);
  const pos = useMemo(() => latLngToPosition(spot.lat, spot.lng, MARKER_RADIUS), [spot.lat, spot.lng]);
  const weight = spot.weight ?? 1;

  const coreU = useMemo(() => ({ uColor: new THREE.Uniform(baseColor.clone()), uIntensity: new THREE.Uniform(1.0), uTime: new THREE.Uniform(0) }), [baseColor]);
  const glowU = useMemo(() => ({ uColor: new THREE.Uniform(baseColor.clone()), uIntensity: new THREE.Uniform(1.0) }), [baseColor]);
  const haloU = useMemo(() => ({ uColor: new THREE.Uniform(baseColor.clone()), uIntensity: new THREE.Uniform(0.6), uTime: new THREE.Uniform(0) }), [baseColor]);

  const tmpQ = useMemo(() => new THREE.Quaternion(), []);
  const tmpC = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime;
    coreU.uTime.value = t; haloU.uTime.value = t;
    let scale: number, core: number, glow: number, ring: number; let col: THREE.Color;
    if (selected) { scale = 2.0; core = 1.4 + 0.08 * Math.sin(t * 1.5); glow = 1.6; ring = 0.85 + 0.1 * Math.sin(t * 1.2); col = _white; }
    else if (hovered && !anyActive) { scale = 1.6; core = 1.3; glow = 1.5; ring = 0.9; col = baseColor; }
    else if (anyActive) { scale = 0.7; core = 0.25; glow = 0.1; ring = 0.08; col = baseColor; }
    else { scale = 1 + 0.15 * Math.sin(t * 2.5 + phase); core = 0.8 + 0.2 * Math.sin(t * 2.5 + phase); glow = 0.6 + 0.15 * Math.sin(t * 2.0 + phase); ring = 0.35 + 0.15 * Math.sin(t * 1.8 + phase + 1.0); col = baseColor; }
    if (group.current) {
      group.current.scale.setScalar(scale * weight);
      if (halo.current) { group.current.getWorldQuaternion(tmpQ); tmpQ.invert(); halo.current.quaternion.copy(tmpQ).multiply(camera.quaternion); }
    }
    coreU.uIntensity.value = core; glowU.uIntensity.value = glow; haloU.uIntensity.value = ring;
    coreU.uColor.value.copy(tmpC.copy(col));
  });

  const stop = (e: ThreeEvent<PointerEvent | MouseEvent>) => e.stopPropagation();
  return (
    <>
      <group ref={group} position={pos}>
        <mesh geometry={coreGeo}><shaderMaterial vertexShader={coreVert} fragmentShader={coreFrag} uniforms={coreU} transparent blending={THREE.AdditiveBlending} depthWrite={false} /></mesh>
        <mesh geometry={glowGeo}><shaderMaterial vertexShader={glowVert} fragmentShader={glowFrag} uniforms={glowU} transparent blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} /></mesh>
        <mesh ref={halo} geometry={haloGeo}><shaderMaterial vertexShader={haloVert} fragmentShader={haloFrag} uniforms={haloU} transparent blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} /></mesh>
      </group>
      <mesh geometry={hitGeo} position={pos} visible={false}
        onClick={(e) => { stop(e); onSelect(spot.id); }}
        onPointerOver={(e) => { stop(e); onHover(spot.id); document.body.style.cursor = "pointer"; }}
        onPointerOut={(e) => { stop(e); onHover(null); document.body.style.cursor = ""; }}>
        <meshBasicMaterial visible={false} />
      </mesh>
    </>
  );
}

export function Hotspots({ spots, selectedId, hoveredId, onSelect, onHover }: { spots: Hotspot[]; selectedId: string | null; hoveredId: string | null; onSelect: (id: string) => void; onHover: (id: string | null) => void }) {
  return (
    <>
      {spots.map((s) => (
        <Marker key={s.id} spot={s} selected={selectedId === s.id} hovered={hoveredId === s.id} anyActive={selectedId !== null} onSelect={onSelect} onHover={onHover} />
      ))}
    </>
  );
}
