import React, { useState } from 'react'
import { Tv, Sparkles } from 'lucide-react'
import { animeData } from '../data/portfolioData'

export default function AnimeSection() {
  const [activeTab, setActiveTab] = useState('favorites')
  const items = animeData.items[activeTab] || []
  const { quote } = animeData

  return (
    <section id="anime" className="relative py-8 sm:py-10 px-5 sm:px-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#9c1b24] inline-flex items-center gap-1.5">
            <Tv className="w-3.5 h-3.5" />
            ANIME WATCHLIST &amp; ARCHIVE
          </span>
          <h2 className="mt-1 kr-heading text-2xl sm:text-3xl uppercase leading-none">
            ANIME LOG
          </h2>
        </div>

        {/* Parchment Category Tabs */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Anime categories">
          {animeData.tabs.map((tab) => {
            const isActive = activeTab === tab.id
            const count = (animeData.items[tab.id] || []).length
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all ${
                  isActive
                    ? 'kr-btn-gold'
                    : 'bg-[#e8dac0] text-[#4e3d2e] border-2 border-[#9e8666] hover:border-[#3d291a]'
                }`}
              >
                {tab.label} ({count})
              </button>
            )
          })}
        </div>
      </div>

      {/* Compact Soul Society Quote Plaque */}
      <div className="mb-5 rounded-xl overflow-hidden border-[3px] border-[#24150a] bg-gradient-to-r from-[#2c1d13] via-[#3a2618] to-[#24160e] text-[#f6efe0] shadow-[0_6px_16px_rgba(24,14,7,0.3)] flex flex-col sm:flex-row items-stretch">
        <div className="sm:w-36 h-28 sm:h-auto shrink-0 relative overflow-hidden border-b-2 sm:border-b-0 sm:border-r-2 border-[#8c6a43]">
          <img
            src={quote.image}
            alt={quote.character}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        </div>
        <div className="p-4 flex flex-col justify-center">
          <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-[#ffe26a] inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {quote.anime} · {quote.character}
          </span>
          <p className="mt-1 font-display text-lg sm:text-xl text-[#fff8e7] tracking-wide">
            &ldquo;{quote.romaji}&rdquo;
          </p>
          <p className="text-xs text-[#d9c39b]">
            {quote.japanese} — <span className="italic">{quote.translation}</span>
          </p>
        </div>
      </div>

      {/* Anime Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-lg bg-[#ede2cc] border-2 border-[#9e8666] shadow-[0_3px_0_#b59f7e] p-3.5 flex flex-col justify-between gap-2"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[9.5px]">
                <span className="px-2 py-0.5 rounded bg-[#9c1b24] text-[#fff8e7] font-bold uppercase">
                  {item.tag}
                </span>
                <span className="font-bold text-[#8c4a19]">
                  #{String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-2 font-display text-base text-[#2b1c11] leading-snug">
                {item.title}
              </h3>
              <p className="font-mono text-[10px] font-semibold text-[#7d532d]">
                {item.subtitle}
              </p>
            </div>
            <p className="text-[11.5px] text-[#574434] leading-relaxed">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
