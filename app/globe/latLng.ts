import * as THREE from "three";

/** Recovered from MITBRAIN PointMarker.js: the same lat/lng → sphere mapping the original globe used. */
export function latLngToPosition(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
}

export const EARTH_RADIUS = 2;
export const MARKER_RADIUS = 2.05;
