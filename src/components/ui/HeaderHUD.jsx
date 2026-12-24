'use client';

import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playerProfile } from '@/data/portfolioData';
import { audioEngine } from '@/lib/audioEngine';

const STAGE_LABELS = [
  'REALM',
  '01 / AI & GAME',
  '02 / SYSTEMS',
  '03 / PERSONAL',
  'GATEWAY',
  'MONUMENTS',
  'SANCTUARY',
];

export default function HeaderHUD({
  stageTarget,
  soundEnabled,
  onToggleSound,
  onOpenMenu,
  onGoHome,
  loaded,
}) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 sm:px-10 py-6 pointer-events-none transition-all duration-700 ${
        loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'
      }`}
    >
      {/* Top-Left Brand Logo + Wordmark */}
      <button
        type="button"
        onClick={() => {
          audioEngine.playHover(540, 0.04);
          onGoHome();
        }}
        className="pointer-events-auto flex items-center gap-3 font-mono text-[11px] sm:text-xs tracking-[0.44em] uppercase text-bone/90 hover:text-amber-relic transition-colors group"
      >
        <img
          src="/icon.svg"
          alt="TH3SISYPHUS logo"
          className="w-6 h-6 sm:w-7 sm:h-7 pixelated transition-transform duration-300 group-hover:scale-110"
        />
        <span>{playerProfile.brand}</span>
      </button>

      {/* Center subtle stage index */}
      <div className="hidden md:flex items-center gap-3 font-mono text-[10px] tracking-[0.28em] uppercase text-bone/50">
        <span className="w-6 h-px bg-bone/25" />
        <span>{STAGE_LABELS[Math.round(stageTarget)] || 'REALM'}</span>
        <span className="w-6 h-px bg-bone/25" />
      </div>

      {/* Top-Right Sound Toggle + Menu Trigger */}
      <div className="pointer-events-auto flex items-center gap-5 sm:gap-7">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          className="group flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-bone/75 hover:text-amber-relic transition-colors"
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5 text-amber-relic" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 text-bone/60 group-hover:text-amber-relic" />
          )}
          <span className="hidden sm:inline">{soundEnabled ? 'ON' : 'SFX'}</span>
        </button>

        <button
          type="button"
          onMouseEnter={() => audioEngine.playHover(620, 0.035)}
          onClick={onOpenMenu}
          className="font-serif italic text-lg sm:text-xl text-bone/90 hover:text-amber-relic transition-colors tracking-wide"
        >
          Menu
        </button>
      </div>
    </header>
  );
}
