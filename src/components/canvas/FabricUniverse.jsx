import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { CottonNebulaParticles } from './CottonNebulaParticles';

export function FabricUniverse({ scrollProgress = 0, mousePos = { x: 0, y: 0 } }) {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#030303']} />
        <fog attach="fog" args={['#030303', 6, 18]} />
        
        {/* Subtle Luxury Lighting System */}
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[4 + mousePos.x * 2, 6 + mousePos.y * 2, 5]}
          intensity={1.6}
          color="#faf8f5"
        />
        <pointLight position={[-6, -4, -4]} intensity={1.2} color="#d4af37" />

        <Suspense fallback={null}>
          {/* Minimalist Deep Obsidian Micro-Dust Atmosphere */}
          <CottonNebulaParticles count={800} mousePos={mousePos} />
        </Suspense>
      </Canvas>
    </div>
  );
}
