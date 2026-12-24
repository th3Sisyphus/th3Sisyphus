'use client';

import React, { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

const RING_COUNT = 8;

function RingSegment({ idx, stageRef }) {
  const groupRef = useRef();
  const matMainRef = useRef();
  const matGlowRef = useRef();
  const accentColor = idx % 3 === 0 ? '#f59e0b' : idx % 3 === 1 ? '#e62429' : '#22d3ee';
  const baseZ = -idx * 1.65;
  const radius = 1.65 + idx * 0.22;

  const { torusGeo, tickGeo } = useMemo(() => {
    const tGeo = new THREE.TorusGeometry(radius, 0.095, 8, 48);
    // Segmented engraved rune ticks circling each weathered ring
    const pts = [];
    const segs = 24;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const rIn = radius - 0.14;
      const rOut = radius + (i % 4 === 0 ? 0.28 : 0.16);
      pts.push(
        new THREE.Vector3(Math.cos(a) * rIn, Math.sin(a) * rIn, 0),
        new THREE.Vector3(Math.cos(a) * rOut, Math.sin(a) * rOut, 0)
      );
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    return { torusGeo: tGeo, tickGeo: lineGeo };
  }, [radius]);

  useEffect(() => {
    return () => {
      torusGeo.dispose();
      tickGeo.dispose();
    };
  }, [torusGeo, tickGeo]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const stage = stageRef.current;
    // Active centered on Stage 4
    const dist = stage - 4.0;
    const vis = THREE.MathUtils.clamp(1.0 - Math.abs(dist) * 1.35, 0, 1);
    groupRef.current.visible = vis > 0.01;
    if (!groupRef.current.visible) return;

    // Camera physically travels through the concentric rings as user scrolls into/out of Stage 4
    const travel = (dist + 0.5) * 11.5;
    groupRef.current.position.z = baseZ + travel - 2.0;
    groupRef.current.rotation.z = t * (0.12 + idx * 0.03) * (idx % 2 === 0 ? 1 : -1) + dist * 0.8;

    const fadeNear = THREE.MathUtils.clamp(1.0 - Math.max(0, groupRef.current.position.z - 2.2) * 0.5, 0, 1);
    const alpha = vis * fadeNear;
    if (matMainRef.current) matMainRef.current.opacity = alpha * 0.88;
    if (matGlowRef.current) matGlowRef.current.opacity = alpha * 0.72;
  });

  return (
    <group ref={groupRef}>
      {/* Weathered obsidian bronze main ring */}
      <mesh geometry={torusGeo}>
        <meshStandardMaterial
          ref={matMainRef}
          color="#1b1822"
          metalness={0.78}
          roughness={0.38}
          emissive={accentColor}
          emissiveIntensity={0.22}
          transparent
          opacity={0}
        />
      </mesh>

      {/* Engraved rune tick spokes */}
      <lineSegments geometry={tickGeo}>
        <lineBasicMaterial
          ref={matGlowRef}
          color={accentColor}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default function ArcaneGateway3D({ stageRef }) {
  const vortexRef = useRef();
  const vortexMatRef = useRef();

  const vortexGeo = useMemo(() => {
    const count = 2400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.25 + Math.pow(Math.random(), 0.7) * 3.4;
      positions[i * 3] = Math.cos(a) * r;
      positions[i * 3 + 1] = Math.sin(a) * r;
      positions[i * 3 + 2] = -Math.random() * 14.0 + 1.0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      vortexGeo.dispose();
    };
  }, [vortexGeo]);

  useFrame((state) => {
    const stage = stageRef.current;
    const vis = THREE.MathUtils.clamp(1.0 - Math.abs(stage - 4.0) * 1.3, 0, 1);
    if (vortexRef.current) {
      vortexRef.current.visible = vis > 0.01;
      vortexRef.current.rotation.z = state.clock.elapsedTime * 0.22;
    }
    if (vortexMatRef.current) {
      vortexMatRef.current.opacity = vis * 0.7;
    }
  });

  return (
    <group>
      {Array.from({ length: RING_COUNT }).map((_, idx) => (
        <RingSegment key={idx} idx={idx} stageRef={stageRef} />
      ))}

      {/* Swirling central energy vortex dust */}
      <points ref={vortexRef} geometry={vortexGeo}>
        <pointsMaterial
          ref={vortexMatRef}
          color="#f59e0b"
          size={0.045}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
