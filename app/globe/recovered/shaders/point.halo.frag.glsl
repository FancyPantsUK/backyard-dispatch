uniform vec3 uColor;
uniform float uIntensity;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 c = vUv - 0.5;
  float dist = length(c) * 2.0;
  float ring = smoothstep(0.85, 0.92, dist) * smoothstep(1.0, 0.94, dist);
  float spin = 0.06 * sin(atan(c.y, c.x) * 3.0 + uTime * 1.5);
  float alpha = (ring + spin * ring) * uIntensity * 0.7;
  gl_FragColor = vec4(uColor, alpha);
}
