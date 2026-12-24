'use client';

import React from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import {
  playerProfile,
  inventoryData,
  questsData,
  channelsData,
} from '@/data/portfolioData';
import { audioEngine } from '@/lib/audioEngine';

export default function ClosingSanctuary({ stageTarget, onGoHome }) {
  const isActive = Math.round(stageTarget) === 6;

  return (
    <div
      data-lenis-prevent
      className={`fixed inset-4 sm:inset-7 z-30 rounded-2xl bg-abyss/92 backdrop-blur-md border border-bone/10 overflow-y-auto transition-all duration-700 ${
        isActive ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none translate-y-8'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-12 py-14 sm:py-20 space-y-20">
        {/* Profile Header */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-end border-b border-bone/15 pb-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-[11px] tracking-[0.36em] uppercase text-amber-relic mb-2">
              Closing Sanctuary · {playerProfile.location}
            </p>
            <h2 className="font-display uppercase text-5xl sm:text-7xl tracking-wide text-bone leading-[0.9]">
              {playerProfile.name}
            </h2>
            <p className="font-serif italic text-xl sm:text-2xl text-bone/80 mt-3">
              {playerProfile.role}
            </p>
          </div>
          <div className="lg:col-span-2">
            <p className="font-mono text-xs sm:text-sm text-bone-ash leading-relaxed">
              {playerProfile.bioShort}
            </p>
          </div>
        </section>

        {/* Tech Arsenal — STRICTLY NO LEVEL BARS / PERCENTAGES / TIERS */}
        <section>
          <div className="mb-8">
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-crimson-reiatsu">
              Equal Artifacts · No Skill Tiers
            </p>
            <h3 className="font-display uppercase text-3xl sm:text-4xl tracking-wide text-bone mt-1">
              Tech Arsenal
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {inventoryData.techArsenal.map((tech) => (
              <div
                key={tech.id}
                className="p-5 border border-bone/15 bg-obsidian/70 hover:border-amber-relic/60 transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-amber-relic mb-2">
                  <span>{tech.tag}</span>
                  <span className="text-bone-ash">{tech.category}</span>
                </div>
                <h4 className="font-display text-2xl uppercase tracking-wide text-bone">
                  {tech.name}
                </h4>
                <p className="font-mono text-xs text-bone-ash leading-relaxed mt-2">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quests & Guild History */}
        <section>
          <div className="mb-8">
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-spiritual-cyan">
              Timeline
            </p>
            <h3 className="font-display uppercase text-3xl sm:text-4xl tracking-wide text-bone mt-1">
              Quests &amp; Guild History
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questsData.map((q) => (
              <div key={q.id} className="p-6 border border-bone/15 bg-obsidian/65">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-amber-relic mb-2">
                  <span>{q.period}</span>
                  <span className="text-bone-ash">{q.type}</span>
                </div>
                <h4 className="font-display text-2xl uppercase tracking-wide text-bone">
                  {q.title}
                </h4>
                <p className="font-serif italic text-base text-bone/70">{q.organization}</p>
                <p className="font-mono text-xs text-bone-ash leading-relaxed mt-3">
                  {q.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {q.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider border border-bone/15 text-bone/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Personal Gear */}
        <section>
          <div className="mb-8">
            <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-amber-relic">
              Loadout
            </p>
            <h3 className="font-display uppercase text-3xl sm:text-4xl tracking-wide text-bone mt-1">
              Personal Gear
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {inventoryData.personalGear.map((g) => (
              <div key={g.id} className="p-4 border border-bone/12 bg-obsidian/55">
                <p className="font-mono text-[10px] tracking-widest uppercase text-bone-ash">
                  {g.category}
                </p>
                <h4 className="font-display text-xl uppercase tracking-wide text-bone mt-1">
                  {g.name}
                </h4>
                <p className="font-mono text-[11px] text-bone-ash leading-relaxed mt-1.5">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Channels */}
        <section className="border-t border-bone/15 pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-mono text-[10px] tracking-[0.32em] uppercase text-crimson-reiatsu">
                Transmissions
              </p>
              <h3 className="font-display uppercase text-4xl sm:text-5xl tracking-wide text-bone mt-1">
                Connect
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                audioEngine.playMorphSweep(false);
                onGoHome();
              }}
              className="inline-flex items-center gap-2 font-serif italic text-xl text-bone hover:text-amber-relic border-b border-bone/50 hover:border-amber-relic pb-1 transition-colors self-start"
            >
              <ArrowUp className="w-4 h-4" /> Return to Hero
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {channelsData.map((ch) => (
              <a
                key={ch.id}
                href={ch.url}
                target={ch.id === 'email' ? undefined : '_blank'}
                rel={ch.id === 'email' ? undefined : 'noreferrer'}
                onMouseEnter={() => audioEngine.playHover(560, 0.035)}
                className="group p-5 border border-bone/15 bg-obsidian/70 hover:border-amber-relic transition-colors flex flex-col justify-between"
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-amber-relic mb-4">
                  <span>{ch.tag}</span>
                  <ArrowUpRight className="w-4 h-4 text-bone-ash group-hover:text-amber-relic transition-colors" />
                </div>
                <div>
                  <p className="font-display text-xl uppercase tracking-wide text-bone">
                    {ch.name}
                  </p>
                  <p className="font-mono text-[11px] text-bone-ash mt-1 break-all">
                    {ch.address}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <p className="mt-14 text-center font-mono text-[10px] tracking-[0.28em] uppercase text-bone/35">
            © 2026 {playerProfile.brand} · {playerProfile.name}
          </p>
        </section>
      </div>
    </div>
  );
}
