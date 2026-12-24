'use client';

import React from 'react';
import { X } from 'lucide-react';
import { playerProfile } from '@/data/portfolioData';
import { audioEngine } from '@/lib/audioEngine';

const NAV_ITEMS = [
  { stage: 0, code: '00', label: "Darren's Realm", desc: 'Hero Gallery & Voxel Figure' },
  { stage: 1, code: '01', label: 'AI & Game Dev Crystal', desc: 'Wave of Zombies, Celoteh & Thesis' },
  { stage: 2, code: '02', label: 'Full-Stack Systems Crystal', desc: 'CBAM, Kameka & KnowledgeHub' },
  { stage: 3, code: '03', label: 'Personal Realm Crystal', desc: 'Field Notes, Spotify & Anime' },
  { stage: 4, code: '04', label: 'The Arcane Gateway', desc: 'Rotating Obsidian Ring Tunnel' },
  { stage: 5, code: '05', label: 'Voxel Monuments', desc: 'Morphing 3D Project Carousel' },
  { stage: 6, code: '06', label: 'Closing Sanctuary', desc: 'Tech Arsenal, Quests & Contact' },
];

export default function MenuDrawer({
  open,
  stageTarget,
  onClose,
  onSelectStage,
  onOpenCrystal,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-obsidian/96 backdrop-blur-lg flex flex-col justify-between px-6 sm:px-14 py-8 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-bone/15 pb-5">
        <span className="flex items-center gap-3 font-mono text-xs tracking-[0.42em] uppercase text-bone/90">
          <img src="/icon.svg" alt="TH3SISYPHUS logo" className="w-6 h-6 pixelated" />
          <span>{playerProfile.brand}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            audioEngine.playClick();
            onClose();
          }}
          className="flex items-center gap-2 font-serif italic text-xl text-bone hover:text-amber-relic transition-colors"
        >
          Close <X className="w-5 h-5" />
        </button>
      </div>

      {/* Stage List */}
      <nav className="my-auto py-8 max-w-4xl">
        <ul className="space-y-3 sm:space-y-4">
          {NAV_ITEMS.map((item) => {
            const active = Math.round(stageTarget) === item.stage;
            return (
              <li key={item.stage}>
                <button
                  type="button"
                  onMouseEnter={() => audioEngine.playHover(440 + item.stage * 40, 0.035)}
                  onClick={() => {
                    audioEngine.playMorphSweep(item.stage === 4);
                    onSelectStage(item.stage);
                    onClose();
                  }}
                  className="group flex items-baseline gap-4 sm:gap-6 text-left w-full"
                >
                  <span
                    className={`font-mono text-xs tracking-widest ${
                      active ? 'text-amber-relic' : 'text-bone-ash group-hover:text-amber-relic'
                    }`}
                  >
                    {item.code}
                  </span>
                  <div>
                    <span
                      className={`font-display uppercase text-3xl sm:text-5xl tracking-wide transition-colors ${
                        active ? 'text-amber-relic' : 'text-bone group-hover:text-amber-relic'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="hidden sm:inline-block ml-4 font-serif italic text-lg text-bone/50">
                      {item.desc}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Quick Direct Crystal Shortcuts */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-bone/15 pt-5 font-mono text-[11px] uppercase tracking-widest text-bone-ash">
        <div className="flex flex-wrap gap-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectStage(3);
              onOpenCrystal('personal');
            }}
            className="hover:text-amber-relic transition-colors"
          >
            Open Tavern &amp; Field Notes →
          </button>
          <a
            href={playerProfile.socials.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-bone transition-colors"
          >
            GitHub
          </a>
          <a
            href={playerProfile.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-bone transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <span>{playerProfile.location}</span>
      </div>
    </div>
  );
}
