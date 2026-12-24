'use client';

import React, { useState } from 'react';
import { X, ArrowUpRight, Sparkles, BookOpen, Disc3 } from 'lucide-react';
import {
  crystalsData,
  projectsData,
  playerProfile,
  questsData,
  fieldNotesData,
  fieldNoteCategories,
  spotifyPlaylists,
  animeData,
} from '@/data/portfolioData';
import { audioEngine } from '@/lib/audioEngine';

function PersonalRealmDetail() {
  const [noteCat, setNoteCat] = useState('All');
  const [openNote, setOpenNote] = useState(null);
  const [animeTab, setAnimeTab] = useState('favorites');

  const filteredNotes =
    noteCat === 'All' ? fieldNotesData : fieldNotesData.filter((n) => n.category === noteCat);

  return (
    <div className="space-y-12">
      {/* Now Status */}
      <div className="border-l-2 border-crimson pl-5 py-1">
        <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-amber-relic mb-1">
          Current Obsession · {playerProfile.currentStatus.updatedAt}
        </p>
        <p className="font-serif italic text-xl sm:text-2xl text-bone/95">
          {playerProfile.currentStatus.currentObsession}
        </p>
      </div>

      {/* Field Notes */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-bone/15 pb-3 mb-6">
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-bone-ash">
              Archive Log
            </p>
            <h3 className="font-display text-3xl uppercase tracking-wide text-bone">
              Field Notes
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {fieldNoteCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNoteCat(cat)}
                className={`px-3 py-1 font-mono text-[10px] uppercase tracking-wider border transition-colors ${
                  noteCat === cat
                    ? 'border-amber-relic text-amber-relic bg-amber-relic/10'
                    : 'border-bone/15 text-bone-ash hover:text-bone'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredNotes.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setOpenNote(note)}
              className="text-left p-5 border border-bone/15 bg-obsidian/70 hover:border-amber-relic/70 transition-colors group"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-bone-ash mb-2">
                <span>{note.category}</span>
                <span className="text-amber-relic">{note.status}</span>
              </div>
              <h4 className="font-display text-xl uppercase tracking-wide text-bone group-hover:text-amber-relic transition-colors flex items-center gap-2">
                <BookOpen className="w-4 h-4 shrink-0" />
                {note.title}
              </h4>
              <p className="mt-2 font-mono text-xs text-bone-ash leading-relaxed">{note.summary}</p>
            </button>
          ))}
        </div>

        {openNote && (
          <div className="mt-4 p-6 border border-amber-relic/40 bg-abyss-elevated">
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <p className="font-mono text-[10px] tracking-widest uppercase text-amber-relic">
                  {openNote.date} · {openNote.category}
                </p>
                <h4 className="font-display text-2xl uppercase tracking-wide text-bone mt-1">
                  {openNote.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setOpenNote(null)}
                className="font-mono text-[10px] uppercase tracking-wider text-bone-ash hover:text-bone"
              >
                Close [×]
              </button>
            </div>
            <p className="font-mono text-xs sm:text-sm text-bone/85 whitespace-pre-line leading-relaxed">
              {openNote.content}
            </p>
          </div>
        )}
      </section>

      {/* Spotify Tavern */}
      <section>
        <div className="flex items-center gap-2 border-b border-bone/15 pb-3 mb-6">
          <Disc3 className="w-5 h-5 text-crimson-reiatsu" />
          <h3 className="font-display text-3xl uppercase tracking-wide text-bone">
            Tavern Playlists
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {spotifyPlaylists.map((tape) => (
            <div key={tape.id} className="border border-bone/15 bg-obsidian/70 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-amber-relic">
                  {tape.code}
                </span>
                <a
                  href={tape.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-[10px] uppercase tracking-wider text-bone-ash hover:text-bone flex items-center gap-1"
                >
                  Open <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
              <iframe
                title={tape.title}
                src={`https://open.spotify.com/embed/playlist/${tape.id}?utm_source=generator&theme=0`}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="rounded-none border border-bone/10"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Anime Archive */}
      <section>
        <div className="relative overflow-hidden border border-crimson/30 bg-obsidian/80 p-6 mb-6">
          <p className="font-serif italic text-2xl sm:text-3xl text-bone">
            &ldquo;{animeData.quote.romaji}&rdquo;
          </p>
          <p className="font-mono text-xs text-crimson-reiatsu mt-1">{animeData.quote.japanese}</p>
          <p className="font-mono text-[11px] text-bone-ash mt-2 uppercase tracking-widest">
            — {animeData.quote.character}, {animeData.quote.anime}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {animeData.tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setAnimeTab(tab.id)}
              className={`px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                animeTab === tab.id
                  ? 'border-crimson-reiatsu text-bone bg-crimson/20'
                  : 'border-bone/15 text-bone-ash hover:text-bone'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(animeData.items[animeTab] || []).map((item) => (
            <div key={item.id} className="p-4 border border-bone/12 bg-abyss/75">
              <p className="font-mono text-[10px] tracking-widest uppercase text-amber-relic">
                {item.subtitle}
              </p>
              <h4 className="font-display text-xl uppercase tracking-wide text-bone mt-1">
                {item.title}
              </h4>
              <p className="font-mono text-[11px] text-bone-ash mt-1.5">{item.note}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function CrystalOverlay({
  stageTarget,
  activeCrystalId,
  onSelectCrystal,
  onCloseCrystal,
}) {
  const rounded = Math.round(stageTarget);
  const currentCrystal = rounded >= 1 && rounded <= 3 ? crystalsData[rounded - 1] : null;
  const detailCrystal = activeCrystalId
    ? crystalsData.find((c) => c.id === activeCrystalId)
    : null;

  const detailProjects = detailCrystal
    ? detailCrystal.projectIds
        .map((id) => projectsData.find((p) => p.id === id))
        .filter(Boolean)
    : [];

  return (
    <>
      {/* Stage HUD: connecting hairlines & minimal relic label */}
      {currentCrystal && !detailCrystal && (
        <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between px-8 sm:px-14 py-24">
          <div className="flex items-start justify-between">
            <div className="max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="font-mono text-xs tracking-[0.35em]"
                  style={{ color: currentCrystal.accent }}
                >
                  {currentCrystal.index} / 03
                </span>
                <span className="w-12 h-px bg-bone/30" />
              </div>
              <h2 className="font-display uppercase text-4xl sm:text-5xl tracking-wide text-bone leading-none">
                {currentCrystal.title}
              </h2>
              <p className="font-serif italic text-lg text-bone/75 mt-1.5">
                {currentCrystal.subtitle}
              </p>
            </div>

            <div className="hidden lg:block max-w-[260px] text-right">
              <p className="font-mono text-[11px] text-bone-ash leading-relaxed">
                {currentCrystal.description}
              </p>
              <p className="font-serif italic text-sm text-bone/60 mt-2">
                Move cursor across the void to glimpse beneath the mist.
              </p>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="hidden sm:block font-mono text-[10px] tracking-[0.28em] uppercase text-bone/45">
              Hover crystal to refract · Scroll to advance
            </span>
            <button
              type="button"
              onMouseEnter={() => audioEngine.playHover(540, 0.04)}
              onClick={() => {
                audioEngine.playCrystal(true);
                onSelectCrystal(currentCrystal.id);
              }}
              className="pointer-events-auto group flex items-center gap-3 font-serif italic text-xl text-bone hover:text-amber-relic transition-colors pb-1 border-b border-bone/50 hover:border-amber-relic"
            >
              <Sparkles className="w-4 h-4" style={{ color: currentCrystal.accent }} />
              Enter {currentCrystal.title}
            </button>
          </div>
        </div>
      )}

      {/* Full-Screen Crystal Detail View Modal */}
      {detailCrystal && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/92 backdrop-blur-md overflow-y-auto"
          data-lenis-prevent
        >
          <div className="max-w-5xl mx-auto px-6 sm:px-10 py-12 sm:py-16">
            {/* Top Return Header */}
            <div className="flex items-center justify-between border-b border-bone/15 pb-6 mb-10">
              <div>
                <p
                  className="font-mono text-[11px] tracking-[0.35em] uppercase mb-1"
                  style={{ color: detailCrystal.accent }}
                >
                  Relic {detailCrystal.index} / 03
                </p>
                <h2 className="font-display uppercase text-4xl sm:text-6xl tracking-wide text-bone leading-none">
                  {detailCrystal.title}
                </h2>
                <p className="font-serif italic text-xl text-bone/75 mt-2">
                  {detailCrystal.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  audioEngine.playClick();
                  onCloseCrystal();
                }}
                className="flex items-center gap-2 px-4 py-2 border border-bone/25 hover:border-amber-relic text-bone hover:text-amber-relic font-mono text-xs uppercase tracking-widest transition-colors"
              >
                <X className="w-4 h-4" />
                Return
              </button>
            </div>

            {/* Hero Artwork Banner */}
            <div className="relative w-full h-56 sm:h-72 overflow-hidden border border-bone/15 mb-12">
              <img
                src={detailCrystal.image}
                alt={detailCrystal.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              <p className="absolute bottom-5 left-6 right-6 font-mono text-xs sm:text-sm text-bone/90 max-w-2xl leading-relaxed">
                {detailCrystal.description}
              </p>
            </div>

            {/* Research Thesis Callout inside AI & Game Dev */}
            {detailCrystal.id === 'ai-game' && (
              <div className="mb-12 p-6 border border-spiritual-cyan/35 bg-abyss/80 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <img
                  src={playerProfile.researchFocus.image}
                  alt="Game AI Behaviour Tree Research"
                  className="w-full h-40 object-cover border border-bone/15"
                />
                <div className="md:col-span-2">
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-spiritual-cyan mb-2">
                    Undergraduate Thesis · Game AI
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide text-bone leading-tight">
                    {playerProfile.researchFocus.title}
                  </h3>
                  <p className="font-mono text-xs text-bone-ash leading-relaxed mt-3">
                    {playerProfile.researchFocus.summary}
                  </p>
                </div>
              </div>
            )}

            {/* Systems Architecture Callout inside Full-Stack Systems */}
            {detailCrystal.id === 'systems' && (
              <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                {questsData
                  .filter((q) => q.id === 'quest-intern' || q.id === 'quest-4')
                  .map((q) => (
                    <div key={q.id} className="p-5 border border-amber-relic/30 bg-abyss/75">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-amber-relic">
                        {q.period} · {q.organization}
                      </p>
                      <h3 className="font-display text-2xl uppercase tracking-wide text-bone mt-1">
                        {q.title}
                      </h3>
                      <p className="font-mono text-xs text-bone-ash leading-relaxed mt-2">
                        {q.description}
                      </p>
                    </div>
                  ))}
              </div>
            )}

            {/* Project Showcase Cards for AI & Systems */}
            {detailProjects.length > 0 && (
              <div className="space-y-8">
                {detailProjects.map((proj) => (
                  <article
                    key={proj.id}
                    className="grid grid-cols-1 md:grid-cols-5 gap-6 border border-bone/15 bg-abyss/70 p-5 sm:p-6"
                  >
                    <div className="md:col-span-2 overflow-hidden border border-bone/10">
                      <img
                        src={proj.pixelImage || proj.image}
                        alt={proj.title}
                        className="w-full h-48 md:h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="md:col-span-3 flex flex-col justify-between">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-amber-relic">
                          {proj.code} · {proj.subtitle}
                        </p>
                        <h3 className="font-display text-3xl uppercase tracking-wide text-bone mt-1">
                          {proj.title}
                        </h3>
                        <p className="font-mono text-xs sm:text-sm text-bone/80 leading-relaxed mt-3">
                          {proj.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {proj.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border border-bone/15 text-bone/80 bg-obsidian/70"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-5">
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-serif italic text-lg text-bone hover:text-amber-relic border-b border-bone/40 hover:border-amber-relic pb-0.5 transition-colors"
                        >
                          View repository <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Personal Realm custom experience */}
            {detailCrystal.id === 'personal' && <PersonalRealmDetail />}
          </div>
        </div>
      )}
    </>
  );
}
