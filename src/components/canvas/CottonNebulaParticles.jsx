import React, { useRef, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

// Floating 3D Textured Luxury Shirt Image Card - Dual Diagonal Rain Motion
function DualDiagonalRainingShirtParticle({ texturePath, initialPos = [0, 0, 0], scale = 1, fallSpeed = 1, rotationSpeed = 0.5, direction = 1 }) {
  const meshRef = useRef();
  const texture = useLoader(THREE.TextureLoader, texturePath);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Continuous dual diagonal rain motion (down and left/right based on direction)
    meshRef.current.position.y -= delta * fallSpeed * 1.5;
    meshRef.current.position.x += delta * fallSpeed * 0.8 * direction; // direction is +1 (right) or -1 (left)
    
    // Organic depth wave sway
    meshRef.current.position.z = initialPos[2] + Math.sin(state.clock.getElapsedTime() * 0.8 + initialPos[0]) * 0.2;

    // Reset back to top when exiting viewport bounds
    if (meshRef.current.position.y < -7.5 || Math.abs(meshRef.current.position.x) > 12) {
      meshRef.current.position.y = 7.5 + Math.random() * 2;
      meshRef.current.position.x = direction > 0 ? -6 - Math.random() * 6 : 6 + Math.random() * 6;
    }

    // Smooth rotation while drifting diagonally
    meshRef.current.rotation.y += delta * 0.25 * rotationSpeed * direction;
    meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.4) * 0.15;
  });

  return (
    <group ref={meshRef} position={initialPos} scale={[scale, scale, scale]}>
      {/* Textured Shirt Image Plane */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[1.5, 1.5]} />
        <meshStandardMaterial
          map={texture}
          transparent
          opacity={0.75}
          roughness={0.2}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Subtle Gold Frame Bezel */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[1.58, 1.58]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export function CottonNebulaParticles({ count = 600, mousePos = { x: 0, y: 0 } }) {
  const pointsRef = useRef();

  // 14 dual diagonal raining formal shirt image instances
  const rainingShirtsData = useMemo(() => {
    const paths = [
      '/assets/shirts/sovereign_silk.png',
      '/assets/shirts/midnight_twill.png',
      '/assets/shirts/royal_oxford.png',
      '/assets/brand/hero_artwork.png',
    ];

    const list = [];
    for (let i = 0; i < 14; i++) {
      const path = paths[i % paths.length];
      const x = -10 + Math.random() * 20;
      const y = -6 + Math.random() * 15;
      const z = -1.5 - Math.random() * 3.5;
      const scale = 0.75 + Math.random() * 0.35;
      const fallSpeed = 0.6 + Math.random() * 0.8;
      const rotationSpeed = 0.5 + Math.random() * 1.0;
      const direction = i % 2 === 0 ? 1 : -1; // Alternate left and right diagonal directions!
      list.push({ path, position: [x, y, z], scale, fallSpeed, rotationSpeed, direction });
    }
    return list;
  }, []);

  const [positions, originalPositions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const origPos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const colorIvory = new THREE.Color('#faf8f5');
    const colorGold = new THREE.Color('#d4af37');

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 22;
      const y = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 16;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      origPos[i * 3] = x;
      origPos[i * 3 + 1] = y;
      origPos[i * 3 + 2] = z;

      const pColor = Math.random() > 0.4 ? colorIvory : colorGold;
      col[i * 3] = pColor.r;
      col[i * 3 + 1] = pColor.g;
      col[i * 3 + 2] = pColor.b;
    }

    return [pos, origPos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const geo = pointsRef.current.geometry;
    const posArr = geo.attributes.position.array;

    // Dual-diagonal micro-dust particle rainfall
    for (let i = 0; i < count; i++) {
      const idxY = i * 3 + 1;
      const idxX = i * 3;

      posArr[idxY] -= delta * 0.9;
      posArr[idxX] += delta * 0.4 * (i % 2 === 0 ? 1 : -1);

      if (posArr[idxY] < -9 || Math.abs(posArr[idxX]) > 12) {
        posArr[idxY] = 9;
        posArr[idxX] = (Math.random() - 0.5) * 20;
      }
    }

    geo.attributes.position.needsUpdate = true;
  });

  return (
    <group>
      {/* Background Dual Diagonal Raining Embers */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={0.3}
          sizeAttenuation
        />
      </points>

      {/* Raining Photorealistic Formal Shirt Image Cards - Dual Diagonal Trajectory */}
      <React.Suspense fallback={null}>
        {rainingShirtsData.map((data, idx) => (
          <DualDiagonalRainingShirtParticle
            key={idx}
            texturePath={data.path}
            initialPos={data.position}
            scale={data.scale}
            fallSpeed={data.fallSpeed}
            rotationSpeed={data.rotationSpeed}
            direction={data.direction}
          />
        ))}
      </React.Suspense>
    </group>
  );
}
