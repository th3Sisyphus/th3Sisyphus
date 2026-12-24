'use client';

import React, { useRef, useEffect, Suspense } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import HeroAndLoader3D from './HeroAndLoader3D';
import CrystalShowcase3D from './CrystalShowcase3D';
import ArcaneGateway3D from './ArcaneGateway3D';
import MonumentCarousel3D from './MonumentCarousel3D';

function StageRig({ stageTarget, stageRef, loadProgressRef, mouseRef, mouseVelRef, activeProjectIndex, onSelectCrystal }) {
  const lightRef = useRef();

  useFrame((state, delta) => {
    // Smooth inertial stage interpolation
    stageRef.current = THREE.MathUtils.lerp(stageRef.current, stageTarget, Math.min(1, delta * 3.1));

    // Decay cursor velocity gently
    mouseVelRef.current.x *= 0.88;
    mouseVelRef.current.y *= 0.88;

    // Evolve warm directional light color per stage
    if (lightRef.current) {
      const s = stageRef.current;
      const targetColor =
        s < 1.5
          ? '#f59e0b'
          : s < 2.5
          ? '#22d3ee'
          : s < 3.5
          ? '#ff2e4c'
          : '#f59e0b';
      lightRef.current.color.lerp(new THREE.Color(targetColor), Math.min(1, delta * 2.2));
    }
  });

  return (
    <>
      <ambientLight intensity={0.62} color="#d4d2cc" />
      <directionalLight ref={lightRef} position={[5, 6, 4]} intensity={1.8} color="#f59e0b" />
      <directionalLight position={[-4, -2, 3]} intensity={0.75} color="#22d3ee" />

      {/* Subtle drifting atmospheric embers across the entire journey */}
      <Sparkles count={70} scale={[12, 8, 10]} size={1.6} speed={0.2} opacity={0.35} color="#f59e0b" />

      <HeroAndLoader3D
        mouseRef={mouseRef}
        mouseVelRef={mouseVelRef}
        stageRef={stageRef}
        loadProgressRef={loadProgressRef}
      />

      <CrystalShowcase3D
        stageRef={stageRef}
        mouseRef={mouseRef}
        onSelectCrystal={onSelectCrystal}
      />

      <ArcaneGateway3D stageRef={stageRef} />

      <MonumentCarousel3D
        stageRef={stageRef}
        mouseRef={mouseRef}
        mouseVelRef={mouseVelRef}
        activeProjectIndex={activeProjectIndex}
      />
    </>
  );
}

export default function ExperienceCanvas({
  stageTarget,
  loadProgressRef,
  activeProjectIndex,
  onSelectCrystal,
}) {
  const stageRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const mouseVelRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseVelRef.current.x = THREE.MathUtils.clamp(nx - mouseRef.current.x, -0.18, 0.18);
      mouseVelRef.current.y = THREE.MathUtils.clamp(ny - mouseRef.current.y, -0.18, 0.18);
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 44 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        className="w-full h-full"
      >
        <Suspense fallback={null}>
          <StageRig
            stageTarget={stageTarget}
            stageRef={stageRef}
            loadProgressRef={loadProgressRef}
            mouseRef={mouseRef}
            mouseVelRef={mouseVelRef}
            activeProjectIndex={activeProjectIndex}
            onSelectCrystal={onSelectCrystal}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
