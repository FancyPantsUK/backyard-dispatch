uniform vec3 uColor;
uniform float uIntensity;
uniform float uTime;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  float fresnel = 1.0 - abs(dot(vNormal, vViewDir));
  fresnel = pow(fresnel, 1.8);
  float core = 0.45 + 0.55 * fresnel;
  float shimmer = 1.0 + 0.12 * sin(uTime * 4.0 + fresnel * 6.28);
  float alpha = core * uIntensity * shimmer;
  vec3 col = uColor + vec3(fresnel * 0.3);
  gl_FragColor = vec4(col, alpha);
}
