export const ClothShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: [0.95, 0.93, 0.88] }, // Cream / Ivory
    uRimColor: { value: [0.83, 0.68, 0.21] }, // Soft Gold
    uMouse: { value: [0, 0] },
    uDisplacementStrength: { value: 0.05 }, // Very gentle displacement
  },
  vertexShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uDisplacementStrength;
    
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;
    varying float vWave;

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      
      vec3 pos = position;
      
      // Extremely subtle formal silk ripple
      float wave = sin(pos.y * 1.2 + uTime * 0.8) * cos(pos.x * 1.2 + uTime * 0.5) * uDisplacementStrength;
      pos += normal * wave;
      vWave = wave;

      vPosition = (modelViewMatrix * vec4(pos, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    uniform vec3 uRimColor;
    uniform float uTime;

    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec2 vUv;
    varying float vWave;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(-vPosition);

      // Soft luxury studio lighting
      vec3 lightDir = normalize(vec3(1.0, 1.2, 2.0));
      float diff = max(dot(normal, lightDir), 0.0);

      // Subtle silk specular highlight
      vec3 halfDir = normalize(lightDir + viewDir);
      float spec = pow(max(dot(normal, halfDir), 0.0), 48.0);

      // Elegant rim lighting for gold contour definition
      float rim = 1.0 - max(dot(viewDir, normal), 0.0);
      rim = pow(rim, 4.0);

      vec3 baseColor = uColor;
      vec3 finalColor = baseColor * (0.5 + diff * 0.4) + vec3(spec * 0.25) + uRimColor * rim * 0.4;

      gl_FragColor = vec4(finalColor, 0.98);
    }
  `
};
