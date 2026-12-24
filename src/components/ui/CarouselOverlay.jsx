'use client';

import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { projectsData } from '@/data/portfolioData';
import { audioEngine } from '@/lib/audioEngine';

export default function CarouselOverlay({
  stageTarget,
  activeProjectIndex,
  onChangeProject,
}) {
  const dragStartX = useRef(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const isActive = Math.round(stageTarget) === 5;
  const current = projectsData[activeProjectIndex] || projectsData[0];

  const handleNext = () => {
    audioEngine.playMorphSweep(false);
    onChangeProject((activeProjectIndex + 1) % projectsData.length);
  };
  const handlePrev = () => {
    audioEngine.playMorphSweep(false);
    onChangeProject((activeProjectIndex - 1 + projectsData.length) % projectsData.length);
  };

  if (!isActive) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-20 flex flex-col justify-between px-6 sm:px-14 py-24 pointer-events-none select-none"
        onPointerDown={(e) => {
          dragStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartX.current == null) return;
          const dx = e.clientX - dragStartX.current;
          if (dx > 60) handlePrev();
          else if (dx < -60) handleNext();
          dragStartX.current = null;
        }}
      >
        {/* Top Row: Counter + Monument Title */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.35em] text-amber-relic mb-1">
              {current.code} · {current.category}
            </p>
            <h2 className="font-display uppercase text-4xl sm:text-6xl tracking-wide text-bone leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              {current.title}
            </h2>
            <p className="font-serif italic text-lg sm:text-xl text-bone/80 mt-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              {current.subtitle}
            </p>
          </div>

          {/* Left/Right Navigation Arrows */}
          <div className="pointer-events-auto flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous monument"
              className="p-2.5 border border-bone/25 hover:border-amber-relic text-bone hover:text-amber-relic transition-colors bg-obsidian/70 backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next monument"
              className="p-2.5 border border-bone/25 hover:border-amber-relic text-bone hover:text-amber-relic transition-colors bg-obsidian/70 backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom Row: Info + Artwork Preview Card + Selectors */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-md pointer-events-auto">
            <p className="font-mono text-xs text-bone/85 leading-relaxed line-clamp-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {current.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href={current.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-serif italic text-lg text-bone hover:text-amber-relic border-b border-bone/50 hover:border-amber-relic pb-0.5 transition-colors"
              >
                Inspect source <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex flex-wrap gap-1.5">
                {current.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider border border-bone/20 text-bone/80 bg-obsidian/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 pointer-events-auto">
            {/* Crisp Project Pixel-Art Thumbnail Plate */}
            <button
              type="button"
              onMouseEnter={() => audioEngine.playHover(520, 0.03)}
              onClick={() => {
                audioEngine.playClick();
                setPreviewOpen(true);
              }}
              className="group relative w-52 sm:w-60 aspect-video overflow-hidden border border-bone/25 hover:border-amber-relic bg-obsidian/80 transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
            >
              <img
                src={current.pixelImage || current.image}
                alt={current.title}
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent" />
              <span className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-bone/90">
                <span>View Artwork</span>
                <Maximize2 className="w-3 h-3 text-amber-relic" />
              </span>
            </button>

            {/* Monument Selector Strip */}
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {projectsData.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    if (idx === activeProjectIndex) return;
                    audioEngine.playMorphSweep(false);
                    onChangeProject(idx);
                  }}
                  className={`px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase border transition-all bg-obsidian/65 backdrop-blur-sm ${
                    idx === activeProjectIndex
                      ? 'border-amber-relic text-amber-relic bg-amber-relic/15'
                      : 'border-bone/15 text-bone-ash hover:text-bone hover:border-bone/40'
                  }`}
                >
                  0{idx + 1} · {p.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Artwork & Project Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md flex items-center justify-center p-6 sm:p-10"
          data-lenis-prevent
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full border border-bone/20 bg-abyss p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-amber-relic">
                  {current.code} · {current.category}
                </p>
                <h3 className="font-display text-3xl uppercase tracking-wide text-bone">
                  {current.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="p-2 border border-bone/20 hover:border-amber-relic text-bone hover:text-amber-relic transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-hidden border border-bone/15">
              <img
                src={current.pixelImage || current.image}
                alt={current.title}
                className="w-full max-h-[60vh] object-cover"
              />
            </div>

            <p className="mt-4 font-mono text-xs sm:text-sm text-bone/85 leading-relaxed">
              {current.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {current.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider border border-bone/15 text-bone/80 bg-obsidian/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={current.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-serif italic text-lg text-amber-relic border-b border-amber-relic/60 pb-0.5"
              >
                Open repository <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
