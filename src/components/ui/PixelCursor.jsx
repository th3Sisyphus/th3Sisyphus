'use client';

import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '@/lib/audioEngine';

export default function PixelCursor() {
  const reticleRef = useRef(null);
  const dotRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;
    setEnabled(true);

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let rafId = 0;

    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }
      const el = document.elementFromPoint(tx, ty);
      const isInteractive = !!el?.closest('a, button, [role="button"], input, textarea, select');
      setHovered(isInteractive);
    };

    const spawnSparks = (x, y) => {
      for (let i = 0; i < 6; i++) {
        const spark = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const dist = 16 + Math.random() * 20;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist;
        spark.style.position = 'fixed';
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        spark.style.width = '4px';
        spark.style.height = '4px';
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '9999';
        spark.style.backgroundColor = i % 2 === 0 ? '#f59e0b' : i % 3 === 0 ? '#22d3ee' : '#ff2e4c';
        spark.style.transform = 'translate(-50%, -50%)';
        spark.style.transition = 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), opacity 320ms ease-out';
        document.body.appendChild(spark);

        requestAnimationFrame(() => {
          spark.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.3)`;
          spark.style.opacity = '0';
        });
        setTimeout(() => spark.remove(), 360);
      }
    };

    const onDown = (e) => {
      setClicking(true);
      audioEngine.playClick();
      spawnSparks(e.clientX, e.clientY);
    };
    const onUp = () => setClicking(false);

    const tick = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer tracking pixel reticle */}
      <div
        ref={reticleRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none transition-[width,height,border-color] duration-150"
        style={{
          width: hovered ? 36 : clicking ? 18 : 26,
          height: hovered ? 36 : clicking ? 18 : 26,
        }}
      >
        <span className={`absolute top-0 left-0 w-2 h-2 border-t border-l ${hovered ? 'border-amber-relic' : 'border-bone/75'}`} />
        <span className={`absolute top-0 right-0 w-2 h-2 border-t border-r ${hovered ? 'border-amber-relic' : 'border-bone/75'}`} />
        <span className={`absolute bottom-0 left-0 w-2 h-2 border-b border-l ${hovered ? 'border-crimson-reiatsu' : 'border-bone/75'}`} />
        <span className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r ${hovered ? 'border-crimson-reiatsu' : 'border-bone/75'}`} />
      </div>

      {/* Crisp pixel center dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 z-[9998] pointer-events-none w-1.5 h-1.5 transition-colors duration-150 ${
          hovered ? 'bg-spiritual-cyan' : 'bg-amber-relic'
        }`}
      />
    </>
  );
}
