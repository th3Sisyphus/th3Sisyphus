'use client';

import React from 'react';
import { playerProfile } from '@/data/portfolioData';
import { audioEngine } from '@/lib/audioEngine';

export default function HeroOverlay({ loadPercent, loaded, stageTarget, onEnterRealm }) {
  const isHeroActive = stageTarget === 0;

  return (
    <>
      {/* Stage 01 — Minimal Integrated Arcane Seal Loader HUD */}
      <div
        className={`fixed inset-0 z-30 flex flex-col items-center justify-end pb-14 sm:pb-20 pointer-events-none transition-opacity duration-700 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-mono text-[11px] tracking-[0.46em] uppercase text-bone/80 mb-2">
          {playerProfile.brand}
        </p>
        <div className="flex items-center gap-4">
          <span className="w-12 h-px bg-bone/30" />
          <span className="font-mono text-xs tracking-[0.3em] text-amber-relic tabular-nums">
            {String(Math.min(100, Math.round(loadPercent))).padStart(2, '0')}%
          </span>
          <span className="w-12 h-px bg-bone/30" />
        </div>
        <p className="mt-3 font-serif italic text-sm text-bone/55">
          Awakening the realm...
        </p>
      </div>

      {/* Stage 02 — Hero Gallery Typography Overlay */}
      <div
        className={`fixed inset-0 z-20 flex flex-col justify-between px-6 sm:px-10 pb-8 pt-20 pointer-events-none transition-all duration-700 ${
          loaded && isHeroActive ? 'opacity-100 translate-y-0' : 'opacity-0 pointer-events-none -translate-y-4'
        }`}
      >
        {/* Center Display Title positioned behind lower hooded particle figure */}
        <div className="flex-1 flex flex-col items-center justify-center -mt-20 sm:-mt-28 text-center">
          <p className="font-serif italic text-lg sm:text-2xl md:text-[26px] text-bone/90 tracking-wide mb-1 drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)]">
            Yōkoso, watashi no Soul Society
          </p>
          <h1 className="font-display font-bold uppercase text-6xl sm:text-8xl md:text-[108px] lg:text-[128px] leading-[0.88] tracking-[0.03em] text-bone drop-shadow-[0_8px_40px_rgba(7,7,11,0.85)]">
            DARREN&apos;S
            <br />
            REALM
          </h1>
        </div>

        {/* Bottom 3-Column Editorial Bar matching Lost Empires */}
        <div className="flex items-end justify-between gap-4">
          {/* Bottom-Left Tagline */}
          <p className="font-serif italic text-sm sm:text-lg text-bone/85 max-w-[190px] sm:max-w-[230px] leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            {playerProfile.tagline}
          </p>

          {/* Bottom-Center Magnetic CTA */}
          <button
            type="button"
            onMouseEnter={() => audioEngine.playHover(580, 0.04)}
            onClick={() => {
              audioEngine.playMorphSweep(false);
              onEnterRealm();
            }}
            className="pointer-events-auto group relative font-serif italic text-xl sm:text-2xl text-bone hover:text-amber-relic transition-colors pb-1.5"
          >
            Enter realm
            <span className="absolute left-0 right-0 bottom-0 h-px bg-bone/75 group-hover:bg-amber-relic group-hover:scale-x-110 transition-all duration-300" />
          </button>

          {/* Bottom-Right Scroll Cue */}
          <div className="hidden sm:flex items-center gap-3 font-serif italic text-base text-bone/80 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            <span>Scroll to enter</span>
            <span className="relative w-px h-7 bg-bone/25 overflow-hidden">
              <span className="absolute top-0 left-0 w-full h-3 bg-amber-relic animate-pulse" />
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
