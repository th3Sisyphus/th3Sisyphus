'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { audioEngine } from '@/lib/audioEngine';
import PixelCursor from '@/components/ui/PixelCursor';
import HeaderHUD from '@/components/ui/HeaderHUD';
import HeroOverlay from '@/components/ui/HeroOverlay';
import CrystalOverlay from '@/components/ui/CrystalOverlay';
import CarouselOverlay from '@/components/ui/CarouselOverlay';
import ClosingSanctuary from '@/components/ui/ClosingSanctuary';
import MenuDrawer from '@/components/ui/MenuDrawer';

// WebGL canvas must render client-side only
const ExperienceCanvas = dynamic(
  () => import('@/components/canvas/ExperienceCanvas'),
  { ssr: false }
);

const MAX_STAGE = 6;
const WHEEL_LOCK_MS = 850;

export default function HomePage() {
  const [loadPercent, setLoadPercent] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [stageTarget, setStageTarget] = useState(0);
  const [activeCrystalId, setActiveCrystalId] = useState(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const loadProgressRef = useRef(0); // 0..1 loading, 1..2 morphing into Hero figure
  const lockUntilRef = useRef(0);
  const touchStartYRef = useRef(null);

  // Stage 01 — Arcane Seal Loader progression -> seamless particle morph into Hero figure
  useEffect(() => {
    let start = performance.now();
    let rafId = 0;
    const loadDuration = 1450; // short, cinematic
    const morphDuration = 1150;

    const tick = (now) => {
      const elapsed = now - start;
      if (elapsed < loadDuration) {
        const p = Math.min(1, elapsed / loadDuration);
        loadProgressRef.current = p;
        setLoadPercent(p * 100);
        rafId = requestAnimationFrame(tick);
      } else {
        setLoadPercent(100);
        setLoaded(true);
        const mp = Math.min(1, (elapsed - loadDuration) / morphDuration);
        loadProgressRef.current = 1.0 + mp;
        if (mp < 1) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const stepStage = useCallback(
    (delta) => {
      if (!loaded || menuOpen || activeCrystalId) return;
      const now = performance.now();
      if (now < lockUntilRef.current) return;

      setStageTarget((prev) => {
        const next = Math.max(0, Math.min(MAX_STAGE, prev + delta));
        if (next === prev) return prev;
        lockUntilRef.current = now + WHEEL_LOCK_MS;
        if (next === 4 || prev === 4) {
          audioEngine.playMorphSweep(true);
        } else if (next >= 1 && next <= 3) {
          audioEngine.playCrystal(false);
        } else {
          audioEngine.playMorphSweep(false);
        }
        return next;
      });
    },
    [loaded, menuOpen, activeCrystalId]
  );

  // Controlled reversible wheel, keyboard & touch navigation across Stages 0..6
  useEffect(() => {
    const onWheel = (e) => {
      if (!loaded || menuOpen || activeCrystalId) return;
      // Allow native scrolling inside Closing Sanctuary modal once active
      if (e.target.closest?.('[data-lenis-prevent]')) {
        const scroller = e.target.closest('[data-lenis-prevent]');
        if (scroller && e.deltaY < 0 && scroller.scrollTop <= 2 && stageTarget === 6) {
          // Scroll up at very top of sanctuary returns to Carousel (Stage 5)
          e.preventDefault();
          stepStage(-1);
        }
        return;
      }

      if (Math.abs(e.deltaY) < 18) return;
      e.preventDefault();
      stepStage(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeCrystalId) setActiveCrystalId(null);
        else if (menuOpen) setMenuOpen(false);
        return;
      }
      if (!loaded || menuOpen || activeCrystalId) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepStage(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepStage(-1);
      }
    };

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e) => {
      if (touchStartYRef.current == null) return;
      if (e.target.closest?.('[data-lenis-prevent]')) {
        touchStartYRef.current = null;
        return;
      }
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(dy) > 48) {
        stepStage(dy > 0 ? 1 : -1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [loaded, menuOpen, activeCrystalId, stageTarget, stepStage]);

  const handleToggleSound = () => {
    const next = audioEngine.toggle();
    setSoundEnabled(next);
  };

  const isFramed = stageTarget >= 1;

  // Dynamic subtle ambient glow tint evolving across gallery stages
  const ambientTint =
    stageTarget === 1
      ? 'rgba(34, 211, 238, 0.14)'
      : stageTarget === 2
      ? 'rgba(245, 158, 11, 0.14)'
      : stageTarget === 3
      ? 'rgba(255, 46, 76, 0.14)'
      : stageTarget === 4
      ? 'rgba(245, 158, 11, 0.18)'
      : 'rgba(230, 36, 41, 0.10)';

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-obsidian text-bone">
      {/* Custom Dark Shonen Pixel Cursor */}
      <PixelCursor />

      {/* Fixed Master 3D WebGL Frame (smoothly morphs into 95% rounded container after Hero) */}
      <div
        className={`fixed z-0 overflow-hidden transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isFramed
            ? 'inset-3 sm:inset-5 rounded-2xl realm-container-shadow bg-abyss/80'
            : 'inset-0 rounded-none bg-obsidian'
        }`}
      >
        <ExperienceCanvas
          stageTarget={stageTarget}
          loadProgressRef={loadProgressRef}
          activeProjectIndex={activeProjectIndex}
          onSelectCrystal={(id) => setActiveCrystalId(id)}
        />

        {/* Irregular Peripheral Vignette + Upper-Right Diffused Light Leak */}
        <div className="pointer-events-none absolute inset-0 realm-vignette z-10" />
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-colors duration-1000"
          style={{
            background: `radial-gradient(ellipse 46% 42% at 92% 6%, ${ambientTint} 0%, transparent 72%)`,
          }}
        />
      </div>

      {/* Persistent Minimal Header HUD */}
      <HeaderHUD
        stageTarget={stageTarget}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenMenu={() => setMenuOpen(true)}
        onGoHome={() => {
          setActiveCrystalId(null);
          setMenuOpen(false);
          setStageTarget(0);
        }}
        loaded={loaded}
      />

      {/* Stage 01 & 02 — Loader HUD + Hero Editorial Overlay */}
      <HeroOverlay
        loadPercent={loadPercent}
        loaded={loaded}
        stageTarget={stageTarget}
        onEnterRealm={() => setStageTarget(1)}
      />

      {/* Stage 04 — 3D Glass Crystal Labels & Fullscreen Detail View Modal */}
      <CrystalOverlay
        stageTarget={stageTarget}
        activeCrystalId={activeCrystalId}
        onSelectCrystal={(id) => setActiveCrystalId(id)}
        onCloseCrystal={() => setActiveCrystalId(null)}
      />

      {/* Stage 06 — Morphing Voxel Monument Carousel Controls */}
      <CarouselOverlay
        stageTarget={stageTarget}
        activeProjectIndex={activeProjectIndex}
        onChangeProject={setActiveProjectIndex}
      />

      {/* Stage 07 — Closing Sanctuary (Tech Arsenal without level bars, Quests, Gear, Contact) */}
      <ClosingSanctuary
        stageTarget={stageTarget}
        onGoHome={() => setStageTarget(0)}
      />

      {/* Right-Edge Minimal Stage Progress Dots */}
      {loaded && !menuOpen && !activeCrystalId && stageTarget < 6 && (
        <div className="fixed right-4 sm:right-7 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2.5">
          {Array.from({ length: MAX_STAGE + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Go to stage ${idx}`}
              onClick={() => {
                audioEngine.playHover(420 + idx * 45, 0.03);
                setStageTarget(idx);
              }}
              className={`w-1.5 transition-all duration-300 ${
                stageTarget === idx
                  ? 'h-6 bg-amber-relic'
                  : 'h-1.5 bg-bone/30 hover:bg-bone/70'
              }`}
            />
          ))}
        </div>
      )}

      {/* Fullscreen Navigation Drawer */}
      <MenuDrawer
        open={menuOpen}
        stageTarget={stageTarget}
        onClose={() => setMenuOpen(false)}
        onSelectStage={(stage) => {
          setActiveCrystalId(null);
          setStageTarget(stage);
        }}
        onOpenCrystal={(id) => setActiveCrystalId(id)}
      />
    </main>
  );
}
