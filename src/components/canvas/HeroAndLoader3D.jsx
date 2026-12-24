'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { generateArcaneSeal, generateHoodedFigure } from '@/lib/particleShapes';
import {
  voxelParticleVertexShader,
  voxelParticleFragmentShader,
} from '@/shaders/VoxelParticleShader';
import { audioEngine } from '@/lib/audioEngine';

const PARTICLE_COUNT = 13500;

function FloatingFrame({ texture, position, rotation, scale, depthFactor, hoverEnabled, mouseRef, stageRef, idx }) {
  const groupRef = useRef();
  const matRef = useRef();
  const currentPos = useRef(new THREE.Vector3(...position));
  const currentRot = useRef(new THREE.Euler(...rotation));
  const hoveredRef = useRef(false);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const stage = stageRef.current; // 0 = hero, >=1 = drifting outward
    const exit = THREE.MathUtils.clamp(stage * 1.35, 0, 1);

    const mx = hoverEnabled ? mouseRef.current.x : 0;
    const my = hoverEnabled ? mouseRef.current.y : 0;

    // Independent sequential parallax lag + subtle idle float
    const lerpRate = Math.min(1, delta * (2.6 + idx * 0.55));
    const floatY = Math.sin(t * (0.55 + idx * 0.12) + idx * 1.7) * 0.045;
    const floatR = Math.cos(t * (0.4 + idx * 0.09) + idx) * 0.015;

    // Push frames outward during Hero -> Gallery transition
    const spreadX = Math.sign(position[0]) * exit * 3.8;
    const spreadY = Math.sign(position[1] || 0.2) * exit * 1.8;
    const spreadZ = exit * 2.2;

    const targetX = position[0] + mx * depthFactor * 0.34 + spreadX;
    const targetY = position[1] + my * depthFactor * 0.24 + floatY + spreadY;
    const targetZ = position[2] + spreadZ;

    currentPos.current.x = THREE.MathUtils.lerp(currentPos.current.x, targetX, lerpRate);
    currentPos.current.y = THREE.MathUtils.lerp(currentPos.current.y, targetY, lerpRate);
    currentPos.current.z = THREE.MathUtils.lerp(currentPos.current.z, targetZ, lerpRate);

    const targetRX = rotation[0] - my * depthFactor * 0.12;
    const targetRY = rotation[1] + mx * depthFactor * 0.18;
    const targetRZ = rotation[2] + floatR - mx * 0.025 * Math.sign(position[0]);

    currentRot.current.x = THREE.MathUtils.lerp(currentRot.current.x, targetRX, lerpRate);
    currentRot.current.y = THREE.MathUtils.lerp(currentRot.current.y, targetRY, lerpRate);
    currentRot.current.z = THREE.MathUtils.lerp(currentRot.current.z, targetRZ, lerpRate);

    groupRef.current.position.copy(currentPos.current);
    groupRef.current.rotation.copy(currentRot.current);

    const hoverBoost = hoveredRef.current ? 1.045 : 1.0;
    const s = THREE.MathUtils.lerp(groupRef.current.scale.x, hoverBoost, Math.min(1, delta * 6));
    groupRef.current.scale.set(s, s, 1);

    const op = THREE.MathUtils.clamp(1.0 - exit * 1.25, 0, 1);
    groupRef.current.visible = op > 0.01;
    if (matRef.current) matRef.current.opacity = op;
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        if (stageRef.current > 0.4) return;
        e.stopPropagation();
        hoveredRef.current = true;
        audioEngine.playHover(420 + idx * 80, 0.035);
      }}
      onPointerOut={() => {
        hoveredRef.current = false;
      }}
    >
      {/* Outer ornate dark-obsidian & antique amber bezel frame (strictly behind artwork) */}
      <mesh position={[0, 0, -0.05]}>
        <boxGeometry args={[scale[0] + 0.16, scale[1] + 0.16, 0.05]} />
        <meshStandardMaterial
          color="#261d14"
          roughness={0.45}
          metalness={0.68}
          transparent
          opacity={0.95}
        />
      </mesh>
      <mesh position={[0, 0, -0.025]}>
        <boxGeometry args={[scale[0] + 0.07, scale[1] + 0.07, 0.03]} />
        <meshStandardMaterial
          color="#a37a3a"
          roughness={0.35}
          metalness={0.82}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Artwork plane clearly in front of bezel */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[scale[0], scale[1]]} />
        <meshBasicMaterial
          ref={matRef}
          map={texture}
          transparent
          opacity={1}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function HeroAndLoader3D({ mouseRef, mouseVelRef, stageRef, loadProgressRef }) {
  const { size, viewport } = useThree();
  const isCompact = size.width < 900;
  const groupRef = useRef();
  const centerMatRef = useRef();
  const centerFrameRef = useRef();
  const particleRef = useRef();
  const particleMatRef = useRef();
  const sealReadyRef = useRef(0);

  const [centerTex, aiTex, webTex, coffeeTex, animeTex] = useTexture([
    '/assets/realm/hero-centerpiece.jpg',
    '/assets/realm/frame-game-ai.jpg',
    '/assets/realm/frame-fullstack.jpg',
    '/assets/realm/frame-coffee-music.jpg',
    '/assets/realm/frame-anime-realm.jpg',
  ]);

  // Build morphable GPU point cloud: Arcane Seal -> Hooded Developer Figure
  const { geometry, uniforms } = useMemo(() => {
    const seal = generateArcaneSeal(PARTICLE_COUNT, 101);
    const figure = generateHoodedFigure(PARTICLE_COUNT, 202);
    const seeds = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      seeds[i] = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(seal.positions, 3));
    geo.setAttribute('aTarget', new THREE.BufferAttribute(figure.positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(seal.colors, 3));
    geo.setAttribute('aTargetColor', new THREE.BufferAttribute(figure.colors, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(figure.scales, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const u = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uExpand: { value: 0 },
      uPixelRatio: { value: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2) },
      uSize: { value: 3.15 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMouseVel: { value: new THREE.Vector2(0, 0) },
      uMouseActive: { value: 0 },
      uScatterRadius: { value: 0.24 },
      uScatterStrength: { value: 0.34 },
      uEnergyColorA: { value: new THREE.Color('#ff2e4c') },
      uEnergyColorB: { value: new THREE.Color('#22d3ee') },
    };
    return { geometry: geo, uniforms: u };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  // Responsive scale factor matching viewport
  const heroScale = Math.min(1.0, viewport.width / 7.8);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const stage = stageRef.current;
    const loadP = loadProgressRef.current; // 0..1 loader, 1..2 morphing into hero

    // Smoothly morph Arcane Seal -> Hooded Figure once loader hits 100%
    const targetMorph = THREE.MathUtils.clamp((loadP - 1.0) * 1.15, 0, 1);
    sealReadyRef.current = THREE.MathUtils.lerp(sealReadyRef.current, targetMorph, Math.min(1, delta * 3.8));

    // Expand character particles during Stage 0 -> 1 camera dive
    const expand = THREE.MathUtils.clamp(stage * 1.25, 0, 1);

    // Mutate the live ShaderMaterial uniforms directly (avoiding cloned-object desync)
    if (particleMatRef.current?.uniforms) {
      const u = particleMatRef.current.uniforms;
      u.uTime.value = t;
      u.uMorph.value = sealReadyRef.current;
      u.uExpand.value = expand;
      u.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);
      u.uMouseVel.value.set(mouseVelRef.current.x, mouseVelRef.current.y);
      u.uMouseActive.value = stage < 0.7 ? 1.0 : 0.0;
    }

    // Subtle rotation while Arcane Seal is loading, settle into 3/4 bust in Hero
    if (particleRef.current) {
      const spin = (1.0 - sealReadyRef.current) * t * 0.35;
      const mouseTilt = mouseRef.current.x * 0.14 * sealReadyRef.current;
      particleRef.current.rotation.z = spin * (1.0 - sealReadyRef.current);
      particleRef.current.rotation.y = THREE.MathUtils.lerp(
        particleRef.current.rotation.y,
        mouseTilt,
        Math.min(1, delta * 3.0)
      );
      particleRef.current.position.y = THREE.MathUtils.lerp(-0.08, -0.58, sealReadyRef.current) + Math.sin(t * 0.7) * 0.025 * sealReadyRef.current;
      particleRef.current.visible = expand < 0.96;

      // Subtle scatter audio whisper on swift cursor motion near center figure
      const velMag = Math.hypot(mouseVelRef.current.x, mouseVelRef.current.y);
      const nearCenter = Math.hypot(mouseRef.current.x, mouseRef.current.y + 0.18) < 0.42;
      if (stage < 0.35 && sealReadyRef.current > 0.8 && nearCenter && velMag > 0.022) {
        audioEngine.playScatter(Math.min(1, velMag * 12));
      }
    }

    // Centerpiece frame fades in as Hero morph completes & recedes smoothly on dive
    const reveal = THREE.MathUtils.clamp((loadP - 1.15) * 1.4, 0, 1);
    const frameOpacity = reveal * THREE.MathUtils.clamp(1.0 - expand * 1.35, 0, 1);
    if (centerMatRef.current) centerMatRef.current.opacity = frameOpacity;
    if (centerFrameRef.current) {
      centerFrameRef.current.visible = frameOpacity > 0.01;
      centerFrameRef.current.position.x = THREE.MathUtils.lerp(centerFrameRef.current.position.x, mouseRef.current.x * -0.09, Math.min(1, delta * 3));
      centerFrameRef.current.position.y = THREE.MathUtils.lerp(centerFrameRef.current.position.y, 0.22 + mouseRef.current.y * -0.06, Math.min(1, delta * 3));
      centerFrameRef.current.position.z = -1.35 - expand * 2.5;
    }

    if (groupRef.current) {
      groupRef.current.visible = stage < 1.15;
    }
  });

  const framePositions = useMemo(() => {
    if (isCompact) {
      return [
        { pos: [-1.45, 0.95, -0.55], rot: [0.04, 0.28, 0.16], scale: [1.15, 0.86], depth: 0.7 },
        { pos: [-1.32, -0.55, -0.35], rot: [-0.04, 0.24, -0.14], scale: [1.08, 0.82], depth: 1.0 },
        { pos: [1.45, 1.02, -0.5], rot: [0.04, -0.28, -0.18], scale: [1.12, 0.84], depth: 0.8 },
        { pos: [1.35, -0.52, -0.32], rot: [-0.05, -0.26, 0.13], scale: [1.12, 0.84], depth: 1.1 },
      ];
    }
    return [
      { pos: [-2.75, 0.92, -0.45], rot: [0.05, 0.34, 0.22], scale: [1.95, 1.44], depth: 0.85 },
      { pos: [-2.48, -0.68, -0.18], rot: [-0.06, 0.32, -0.18], scale: [1.92, 1.40], depth: 1.15 },
      { pos: [2.72, 1.02, -0.42], rot: [0.04, -0.34, -0.24], scale: [1.82, 1.36], depth: 0.95 },
      { pos: [2.56, -0.62, -0.15], rot: [-0.05, -0.32, 0.17], scale: [2.05, 1.48], depth: 1.25 },
    ];
  }, [isCompact]);

  const frameTextures = [aiTex, webTex, coffeeTex, animeTex];

  return (
    <group ref={groupRef} scale={[heroScale, heroScale, 1]}>
      {/* Central Grand Framed Backdrop */}
      <group ref={centerFrameRef} position={[0, 0.22, -1.35]}>
        <mesh position={[0, 0, -0.07]}>
          <boxGeometry args={[4.85, 3.05, 0.06]} />
          <meshStandardMaterial color="#241b12" roughness={0.5} metalness={0.62} />
        </mesh>
        <mesh position={[0, 0, -0.035]}>
          <boxGeometry args={[4.62, 2.84, 0.04]} />
          <meshStandardMaterial color="#8f6c35" roughness={0.35} metalness={0.78} />
        </mesh>
        <mesh position={[0, 0, 0.015]}>
          <planeGeometry args={[4.46, 2.68]} />
          <meshBasicMaterial
            ref={centerMatRef}
            map={centerTex}
            transparent
            opacity={0}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* 4 Independent Parallax Tilted Frames */}
      {framePositions.map((cfg, idx) => (
        <FloatingFrame
          key={idx}
          idx={idx}
          texture={frameTextures[idx]}
          position={cfg.pos}
          rotation={cfg.rot}
          scale={cfg.scale}
          depthFactor={cfg.depth}
          hoverEnabled={loadProgressRef.current >= 1.2}
          mouseRef={mouseRef}
          stageRef={stageRef}
        />
      ))}

      {/* Central GPU Voxel Particle Sculpture: Arcane Seal -> Hooded Developer Figure */}
      <points ref={particleRef} geometry={geometry} position={[0, -0.58, 0.65]} scale={[1.18, 1.18, 1.0]}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={voxelParticleVertexShader}
          fragmentShader={voxelParticleFragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}
