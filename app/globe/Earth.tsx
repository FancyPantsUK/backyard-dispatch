import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useLoader } from "@react-three/fiber";
import earthVert from "./recovered/shaders/earth.vert.glsl";
import earthFrag from "./recovered/shaders/earth.frag.glsl";
import atmoVert from "./recovered/shaders/atmosphere.vert.glsl";
import atmoFrag from "./recovered/shaders/atmosphere.frag.glsl";
import { EARTH_RADIUS } from "./latLng";

/**
 * Port of MITBRAIN/src/Experience/World/Earth.js (the owner's original globe) to React Three Fiber.
 * Geometry, textures, shader uniforms, sun position and atmosphere scale are the originals.
 * Only the atmosphere colours are re-tuned for the Dispatch palette (defaults below are the originals).
 */
export type EarthProps = {
  dayColor?: string;
  twilightColor?: string;
  rotationSpeed: React.MutableRefObject<number>;
  children?: React.ReactNode;
  groupRef: React.RefObject<THREE.Group | null>;
};

export function Earth({ dayColor = "#00aaff", twilightColor = "#ff6600", rotationSpeed, children, groupRef }: EarthProps) {
  const [day, night, specularClouds] = useLoader(THREE.TextureLoader, ["/earth/2k/day.jpg", "/earth/2k/night.jpg", "/earth/2k/specularClouds.jpg"]);

  useMemo(() => {
    day.colorSpace = THREE.SRGBColorSpace; day.anisotropy = 8;
    night.colorSpace = THREE.SRGBColorSpace; night.anisotropy = 8;
    specularClouds.anisotropy = 8;
  }, [day, night, specularClouds]);

  const sunDirection = useMemo(() => new THREE.Vector3().setFromSpherical(new THREE.Spherical(1, Math.PI * 0.5, 0.5)), []);

  const earthUniforms = useMemo(() => ({
    uDayTexture: new THREE.Uniform(day),
    uNightTexture: new THREE.Uniform(night),
    uSpecularCloudsTexture: new THREE.Uniform(specularClouds),
    uSunDirection: new THREE.Uniform(sunDirection.clone()),
    uAtmosphereDayColor: new THREE.Uniform(new THREE.Color(dayColor)),
    uAtmosphereTwilightColor: new THREE.Uniform(new THREE.Color(twilightColor)),
  }), [day, night, specularClouds, sunDirection, dayColor, twilightColor]);

  const atmoUniforms = useMemo(() => ({
    uSunDirection: new THREE.Uniform(sunDirection.clone()),
    uAtmosphereDayColor: new THREE.Uniform(new THREE.Color(dayColor)),
    uAtmosphereTwilightColor: new THREE.Uniform(new THREE.Color(twilightColor)),
  }), [sunDirection, dayColor, twilightColor]);

  const geometry = useMemo(() => new THREE.SphereGeometry(EARTH_RADIUS, 64, 64), []);
  const spin = useRef(0);

  useFrame((_, delta) => {
    // Original: this.mesh.rotation.y += speed * delta, speed = 0.1 idle, braked toward 0 when a point is focused.
    spin.current += rotationSpeed.current * Math.min(delta, 0.05);
    if (groupRef.current) groupRef.current.rotation.y = spin.current;
  });

  return (
    <>
      <group ref={groupRef}>
        <mesh geometry={geometry}>
          <shaderMaterial vertexShader={earthVert} fragmentShader={earthFrag} uniforms={earthUniforms} />
        </mesh>
        {children}
      </group>
      <mesh geometry={geometry} scale={1.04}>
        <shaderMaterial vertexShader={atmoVert} fragmentShader={atmoFrag} uniforms={atmoUniforms} side={THREE.BackSide} transparent />
      </mesh>
    </>
  );
}
