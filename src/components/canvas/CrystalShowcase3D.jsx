'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { crystalsData } from '@/data/portfolioData';
import {
  crystalShellVertexShader,
  crystalShellFragmentShader,
  crystalInnerVertexShader,
  crystalInnerFragmentShader,
} from '@/shaders/ArcaneCrystalShader';
import {
  pixelMistVertexShader,
  pixelMistFragmentShader,
} from '@/shaders/PixelMistRevealShader';
import { audioEngine } from '@/lib/audioEngine';

function buildTrailCanvas() {
  if (typeof document === 'undefined') return { canvas: null, ctx: null, texture: null };
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return { canvas, ctx, texture };
}

function PixelMistBackdrop({ stageRef, mouseRef }) {
  const { viewport } = useThree();
  const matRef = useRef();
  const prevMouse = useRef({ x: 0, y: 0, active: false });

  const [texAI, texSys, texPer] = useTexture([
    '/assets/realm/crystal-ai-world.jpg',
    '/assets/realm/crystal-systems-world.jpg',
    '/assets/realm/crystal-personal-world.jpg',
  ]);
  const textures = useMemo(() => [texAI, texSys, texPer], [texAI, texSys, texPer]);

  const trail = useMemo(() => buildTrailCanvas(), []);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texAI },
      uTrailMap: { value: trail.texture },
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(16, 9) },
      uBaseColor: { value: new THREE.Color('#090910') },
      uAccentColor: { value: new THREE.Color('#22d3ee') },
      uOpacity: { value: 0 },
    }),
    [texAI, trail.texture]
  );

  useEffect(() => {
    return () => {
      if (trail.texture) trail.texture.dispose();
    };
  }, [trail.texture]);

  useFrame((state, delta) => {
    const stage = stageRef.current;
    // Active exclusivity across Stages 1, 2, 3 (three crystals)
    const visibility =
      stage > 0.35 && stage < 3.65
        ? Math.min(
            THREE.MathUtils.smoothstep(stage, 0.45, 0.95),
            1.0 - THREE.MathUtils.smoothstep(stage, 3.05, 3.55)
          )
        : 0;

    if (!matRef.current?.uniforms) return;
    const u = matRef.current.uniforms;
    u.uOpacity.value = visibility;
    u.uTime.value = state.clock.elapsedTime;
    if (visibility <= 0.01) return;

    // Pick texture & accent color matching closest crystal stage
    const idx = THREE.MathUtils.clamp(Math.round(stage) - 1, 0, 2);
    u.uTexture.value = textures[idx];
    const crystal = crystalsData[idx];
    u.uAccentColor.value.lerp(new THREE.Color(crystal.accent), Math.min(1, delta * 3));

    // Update rolling cursor trail mask — smoothly heals over ~1.7 seconds when cursor stops
    if (trail.ctx && trail.canvas && trail.texture) {
      const ctx = trail.ctx;
      const w = trail.canvas.width;
      const h = trail.canvas.height;

      // Soft decay (~1.7s full heal at 60fps)
      const fadeAlpha = Math.min(0.18, delta * 2.15);
      ctx.fillStyle = `rgba(0, 0, 0, ${fadeAlpha})`;
      ctx.fillRect(0, 0, w, h);

      const mx = (mouseRef.current.x * 0.5 + 0.5) * w;
      const my = (1.0 - (mouseRef.current.y * 0.5 + 0.5)) * h;
      const dist = Math.hypot(mx - prevMouse.current.x, my - prevMouse.current.y);

      if (prevMouse.current.active && dist > 0.5) {
        const radius = 34 + Math.min(24, dist * 0.9);
        const grad = ctx.createRadialGradient(mx, my, 2, mx, my, radius);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.38)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mx, my, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      prevMouse.current.x = mx;
      prevMouse.current.y = my;
      prevMouse.current.active = true;
      trail.texture.needsUpdate = true;
    }
  });

  return (
    <mesh position={[0, 0, -2.6]} scale={[viewport.width * 1.65, viewport.height * 1.65, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={pixelMistVertexShader}
        fragmentShader={pixelMistFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function GlassCrystal({ crystal, index, texture, stageRef, mouseRef, onSelectCrystal }) {
  const groupRef = useRef();
  const shellMatRef = useRef();
  const innerMatRef = useRef();
  const hoverTargetRef = useRef(0);
  const hoverValRef = useRef(0);

  // Unique irregular faceted shard geometry per crystal
  const shellGeo = useMemo(() => {
    const geo = new THREE.OctahedronGeometry(1.42, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const stretchY = 1.28 + (index === 1 ? 0.08 : index === 2 ? -0.06 : 0);
      const irregular = 0.88 + 0.22 * Math.sin(x * 3.1 + index * 2.1) * Math.cos(y * 2.7 + z * 1.9);
      pos.setXYZ(i, x * 0.86 * irregular, y * stretchY * irregular, z * 0.42 * irregular);
    }
    geo.computeVertexNormals();
    return geo;
  }, [index]);

  const shellUniforms = useMemo(
    () => ({
      uAccent: { value: new THREE.Color(crystal.accent) },
      uSecondary: { value: new THREE.Color(crystal.secondary) },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
    }),
    [crystal.accent, crystal.secondary]
  );

  const innerUniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uParallax: { value: new THREE.Vector2(0, 0) },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color(crystal.accent) },
      uOpacity: { value: 0 },
    }),
    [texture, crystal.accent]
  );

  useEffect(() => {
    return () => {
      shellGeo.dispose();
    };
  }, [shellGeo]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const targetStage = index + 1; // 1, 2, 3
    const dist = stageRef.current - targetStage;
    const absDist = Math.abs(dist);
    const opacity = THREE.MathUtils.clamp(1.0 - absDist * 1.45, 0, 1);

    groupRef.current.visible = opacity > 0.01;
    if (!groupRef.current.visible) return;

    hoverValRef.current = THREE.MathUtils.lerp(hoverValRef.current, hoverTargetRef.current, Math.min(1, delta * 5.5));

    // Choreographed arc entrance/exit between crystals
    const offsetX = dist * -4.2;
    const offsetZ = -absDist * 2.2 + hoverValRef.current * 0.35;
    const floatY = Math.sin(t * 0.85 + index * 1.9) * 0.08;

    groupRef.current.position.set(offsetX, floatY, offsetZ);
    groupRef.current.rotation.y = dist * 0.65 + mouseRef.current.x * 0.28 + Math.sin(t * 0.4 + index) * 0.08;
    groupRef.current.rotation.x = -mouseRef.current.y * 0.18;
    groupRef.current.rotation.z = dist * -0.14;

    const sc = (0.94 + hoverValRef.current * 0.07) * (1.0 - absDist * 0.22);
    groupRef.current.scale.setScalar(Math.max(0.5, sc));

    if (shellMatRef.current?.uniforms) {
      const su = shellMatRef.current.uniforms;
      su.uTime.value = t;
      su.uHover.value = hoverValRef.current;
      su.uOpacity.value = opacity;
    }

    if (innerMatRef.current?.uniforms) {
      const iu = innerMatRef.current.uniforms;
      iu.uTime.value = t;
      iu.uHover.value = hoverValRef.current;
      iu.uOpacity.value = opacity;
      iu.uParallax.value.set(mouseRef.current.x, mouseRef.current.y);
    }
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        if (Math.abs(stageRef.current - (index + 1)) > 0.45) return;
        e.stopPropagation();
        hoverTargetRef.current = 1;
        audioEngine.playCrystal(false);
      }}
      onPointerOut={() => {
        hoverTargetRef.current = 0;
      }}
      onClick={(e) => {
        if (Math.abs(stageRef.current - (index + 1)) > 0.45) return;
        e.stopPropagation();
        audioEngine.playCrystal(true);
        onSelectCrystal?.(crystal.id);
      }}
    >
      {/* Inner recessed diorama world with parallax + chromatic split */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[2.15, 2.85]} />
        <shaderMaterial
          ref={innerMatRef}
          vertexShader={crystalInnerVertexShader}
          fragmentShader={crystalInnerFragmentShader}
          uniforms={innerUniforms}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      {/* Outer faceted refractive glass shell */}
      <mesh geometry={shellGeo}>
        <shaderMaterial
          ref={shellMatRef}
          vertexShader={crystalShellVertexShader}
          fragmentShader={crystalShellFragmentShader}
          uniforms={shellUniforms}
          transparent
          depthWrite={false}
          side={THREE.FrontSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Crisp faceted wireframe glint edge */}
      <mesh geometry={shellGeo} scale={[1.008, 1.008, 1.008]}>
        <meshBasicMaterial
          color={crystal.accent}
          wireframe
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export default function CrystalShowcase3D({ stageRef, mouseRef, onSelectCrystal }) {
  const [texAI, texSys, texPer] = useTexture([
    '/assets/realm/crystal-ai-world.jpg',
    '/assets/realm/crystal-systems-world.jpg',
    '/assets/realm/crystal-personal-world.jpg',
  ]);
  const textures = [texAI, texSys, texPer];

  return (
    <group>
      <PixelMistBackdrop stageRef={stageRef} mouseRef={mouseRef} />
      {crystalsData.map((crystal, idx) => (
        <GlassCrystal
          key={crystal.id}
          crystal={crystal}
          index={idx}
          texture={textures[idx]}
          stageRef={stageRef}
          mouseRef={mouseRef}
          onSelectCrystal={onSelectCrystal}
        />
      ))}
    </group>
  );
}
