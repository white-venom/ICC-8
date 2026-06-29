import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ClothShaderMaterial } from './Shaders/clothShader';

export function FloatingShirt3D({ scale = 1, position = [0, 0, 0], mousePos = { x: 0, y: 0 }, isHovered = false, customColor }) {
  const shirtGroupRef = useRef();
  const materialRef = useRef();

  // Create custom shader material instance
  const shaderArgs = useMemo(() => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: ClothShaderMaterial.vertexShader,
      fragmentShader: ClothShaderMaterial.fragmentShader,
      uniforms: THREE.UniformsUtils.clone(ClothShaderMaterial.uniforms),
      transparent: true,
      side: THREE.DoubleSide
    });
    if (customColor) {
      mat.uniforms.uColor.value = customColor;
    }
    return mat;
  }, [customColor]);

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
      materialRef.current.uniforms.uMouse.value = [mousePos.x, mousePos.y];
    }

    if (shirtGroupRef.current) {
      // Gentle floating animation
      const t = state.clock.getElapsedTime();
      shirtGroupRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.15;
      
      // Interactive mouse rotation and tilt
      const targetRotY = mousePos.x * 0.4 + (isHovered ? Math.sin(t * 2) * 0.2 : 0);
      const targetRotX = -mousePos.y * 0.2;

      shirtGroupRef.current.rotation.y = THREE.MathUtils.lerp(shirtGroupRef.current.rotation.y, targetRotY, 0.05);
      shirtGroupRef.current.rotation.x = THREE.MathUtils.lerp(shirtGroupRef.current.rotation.x, targetRotX, 0.05);
    }
  });

  return (
    <group ref={shirtGroupRef} position={position} scale={[scale, scale, scale]}>
      {/* Shared Shader Material */}
      <primitive object={shaderArgs} ref={materialRef} attach="material" />

      {/* Main Body Torso tailoring */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.9, 0.8, 2.4, 32, 32, true]} />
        <primitive object={shaderArgs} attach="material" />
      </mesh>

      {/* Front Placket */}
      <mesh position={[0, -0.2, 0.82]}>
        <boxGeometry args={[0.22, 2.38, 0.04]} />
        <meshStandardMaterial color="#f0eae1" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Luxury Cutaway Collar */}
      <group position={[0, 1.05, 0]}>
        {/* Collar Stand */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.48, 0.52, 0.22, 32, 8, true]} />
          <primitive object={shaderArgs} attach="material" />
        </mesh>
        {/* Left Collar Tip */}
        <mesh position={[-0.35, -0.08, 0.35]} rotation={[0.4, -0.5, -0.2]}>
          <boxGeometry args={[0.4, 0.04, 0.5]} />
          <primitive object={shaderArgs} attach="material" />
        </mesh>
        {/* Right Collar Tip */}
        <mesh position={[0.35, -0.08, 0.35]} rotation={[0.4, 0.5, 0.2]}>
          <boxGeometry args={[0.4, 0.04, 0.5]} />
          <primitive object={shaderArgs} attach="material" />
        </mesh>
      </group>

      {/* Left Sleeve */}
      <group position={[-1.15, 0.6, 0]} rotation={[0.1, 0, 0.35]}>
        <mesh position={[0, -0.7, 0]}>
          <cylinderGeometry args={[0.32, 0.24, 1.5, 24, 16, true]} />
          <primitive object={shaderArgs} attach="material" />
        </mesh>
        {/* Cuff */}
        <mesh position={[0, -1.45, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.2, 24]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.2} metalness={0.2} />
        </mesh>
        {/* Cuff Button */}
        <mesh position={[0.23, -1.45, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
          <meshStandardMaterial color="#e5dfd3" roughness={0.1} metalness={0.8} />
        </mesh>
      </group>

      {/* Right Sleeve */}
      <group position={[1.15, 0.6, 0]} rotation={[0.1, 0, -0.35]}>
        <mesh position={[0, -0.7, 0]}>
          <cylinderGeometry args={[0.32, 0.24, 1.5, 24, 16, true]} />
          <primitive object={shaderArgs} attach="material" />
        </mesh>
        {/* Cuff */}
        <mesh position={[0, -1.45, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.2, 24]} />
          <meshStandardMaterial color="#faf8f5" roughness={0.2} metalness={0.2} />
        </mesh>
        {/* Cuff Button */}
        <mesh position={[-0.23, -1.45, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
          <meshStandardMaterial color="#e5dfd3" roughness={0.1} metalness={0.8} />
        </mesh>
      </group>

      {/* Mother-of-Pearl Placket Buttons */}
      {[0.7, 0.35, 0.0, -0.35, -0.7, -1.05].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0.85]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
          <meshStandardMaterial color="#f7f5f0" roughness={0.1} metalness={0.85} emissive="#d4af37" emissiveIntensity={0.08} />
        </mesh>
      ))}
    </group>
  );
}
