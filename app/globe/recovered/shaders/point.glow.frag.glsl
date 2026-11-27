uniform vec3 uColor;
uniform float uIntensity;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  float fresnel = 1.0 - abs(dot(vNormal, vViewDir));
  fresnel = pow(fresnel, 2.5);
  float alpha = fresnel * uIntensity * 0.4;
  gl_FragColor = vec4(uColor, alpha);
}
