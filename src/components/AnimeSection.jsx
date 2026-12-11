import React, { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Sparkles, Tv } from 'lucide-react'
import { animeData } from '../data/portfolioData'
import TabBar from './TabBar'

export default function AnimeSection() {
  const [activeTab, setActiveTab] = useState('favorites')
  const [spotlightId, setSpotlightId] = useState(animeData.items.favorites[0].id)
  const [slideIndex, setSlideIndex] = useState(0)
  const trackRef = useRef(null)
  const cardRefs = useRef([])

  const tabMeta = animeData.tabs.find((t) => t.id === activeTab) || animeData.tabs[0]
  const items = animeData.items[activeTab] || []
  const spotlight = items.find((item) => item.id === spotlightId) || items[0]
  const spotlightNum = Math.max(1, items.findIndex((item) => item.id === spotlight?.id) + 1)

  const tabs = animeData.tabs.map((t) => ({
    id: t.id,
    label: `${t.label} (${(animeData.items[t.id] || []).length})`,
  }))

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab)
    setSpotlightId(animeData.items[nextTab]?.[0]?.id || null)
    setSlideIndex(0)
    cardRefs.current = []
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0
    }
  }

  const scrollToSlide = (nextIdx) => {
    if (!items.length) return
    const idx = (nextIdx + items.length) % items.length
    setSlideIndex(idx)
    setSpotlightId(items[idx].id)

    const track = trackRef.current
    const card = cardRefs.current[idx]
    if (track && card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="anime" className="relative py-28 border-t-2 border-[#23232f] bg-[#0a0a0c]/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10 border-l-4 border-[#e62429] pl-4 sm:pl-6">
          <span className="text-[#e62429] font-pixel text-xs tracking-wider uppercase flex items-center gap-2 mb-1">
            <Tv className="w-4 h-4" />
            Anime Watchlist &amp; Archive
          </span>
          <h2 className="font-comic text-4xl sm:text-6xl text-[#f4f1ea] uppercase tracking-wide leading-none">
            Anime Log
          </h2>
          <p className="mt-2 text-[#c8c4b9] font-mono text-sm max-w-xl">
            Daftar anime favorit, tontonan ongoing, arsip selesai, dan karakter pilihan.
          </p>
        </div>

        {/* Opening Quote Banner */}
        <div className="mb-12 border-2 border-[#f4f1ea] bg-[#0a0a0c] shadow-[6px_6px_0px_#e62429] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative bg-[#121218] border-b-2 lg:border-b-0 lg:border-r-2 border-[#f4f1ea]">
            <img
              src={animeData.quote.image}
              alt={`${animeData.quote.character} - ${animeData.quote.anime}`}
              className="w-full h-56 sm:h-64 lg:h-full object-cover object-top"
              loading="lazy"
            />
            <span className="absolute bottom-3 left-3 bg-[#0a0a0c]/90 text-[#f59e0b] font-pixel text-[10px] px-2.5 py-1 border border-[#f59e0b] uppercase">
              {animeData.quote.anime} // OPENING PANEL
            </span>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <span className="font-pixel text-[11px] text-[#e62429] uppercase tracking-wider mb-3">
              OPENING QUOTE // SOUL SOCIETY
            </span>
            <blockquote className="font-comic text-3xl sm:text-5xl text-[#f4f1ea] uppercase tracking-wide leading-[1.02] drop-shadow-[2px_2px_0px_#e62429]">
              “{animeData.quote.romaji}”
            </blockquote>
            <p className="font-mono text-xs sm:text-sm text-[#f59e0b] mt-2">
              {animeData.quote.japanese}
            </p>
            <p className="font-mono text-sm text-[#c8c4b9] mt-3 border-l-2 border-[#e62429] pl-3">
              "{animeData.quote.translation}"
            </p>
            <div className="mt-5 pt-4 border-t border-[#23232f] flex flex-wrap items-center justify-between gap-2">
              <span className="font-comic text-2xl text-[#f4f1ea] uppercase tracking-wider">
                — {animeData.quote.character}
              </span>
              <span className="bg-[#121218] text-[#00e5ff] font-pixel text-[10px] px-2.5 py-1 border border-[#23232f] uppercase">
                {animeData.quote.anime}
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8">
          <TabBar
            tabs={tabs}
            active={activeTab}
            onChange={handleTabChange}
            label="Filter anime archive by category"
          />
        </div>

        {/* Middle-Panel Reference Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-2 border-[#f4f1ea] bg-[#0a0a0c] shadow-[8px_8px_0px_#e62429]">

          {/* Left Accent Spotlight Rail */}
          <div className="lg:col-span-4 bg-[#f59e0b] p-5 sm:p-6 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-[#f4f1ea]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-pixel text-xs text-[#0a0a0c] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {tabMeta.railLabel}
              </span>
              <span className="font-pixel text-xs text-[#0a0a0c] font-bold">
                {String(spotlightNum).padStart(2, '0')}/{String(items.length).padStart(2, '0')}
              </span>
            </div>

            {spotlight && (
              <div className="mt-4 flex-1 border-4 border-[#0a0a0c] bg-[#0a0a0c] shadow-[6px_6px_0px_#0a0a0c] flex flex-col justify-between overflow-hidden">
                <div className="relative min-h-[190px] bg-[#121218] flex flex-col items-center justify-center overflow-hidden p-4">
                  {spotlight.image ? (
                    <img
                      src={spotlight.image}
                      alt={spotlight.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <span className="font-comic text-8xl text-[#1e1e2b] select-none leading-none">
                        #{String(spotlightNum).padStart(2, '0')}
                      </span>
                      <span className="mt-2 bg-[#e62429] text-[#f4f1ea] font-pixel text-[10px] px-2.5 py-0.5 border border-[#f4f1ea] uppercase">
                        {spotlight.tag}
                      </span>
                      <span className="mt-3 w-12 h-0.5 bg-[#e62429]" />
                    </>
                  )}
                </div>

                <div className="p-4 bg-[#0a0a0c] border-t-2 border-[#23232f]">
                  <span className="font-pixel text-[10px] text-[#f59e0b] uppercase block">
                    {spotlight.subtitle}
                  </span>
                  <h4 className="font-comic text-3xl text-[#f4f1ea] uppercase tracking-wide leading-none mt-1">
                    {spotlight.title}
                  </h4>
                  <p className="font-mono text-xs text-[#c8c4b9] mt-2 leading-relaxed">
                    {spotlight.note}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Stage & Horizontal Slider */}
          <div className="lg:col-span-8 bg-[#0a0a0c] p-5 sm:p-7 flex flex-col justify-between min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 mb-5 border-b-2 border-[#23232f]">
              <h3 className="font-comic text-4xl sm:text-6xl text-[#f4f1ea] uppercase tracking-wide leading-none">
                {tabMeta.stageTitle}
              </h3>
              <span className="font-pixel text-[11px] text-[#f59e0b] uppercase shrink-0">
                {items.length} {items.length === 1 ? 'ENTRY' : 'ENTRIES'}
              </span>
            </div>

            {/* Horizontal Track */}
            <div
              ref={trackRef}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none' }}
            >
              {items.map((item, idx) => {
                const isSelected = spotlight && spotlight.id === item.id
                const widthClass =
                  items.length === 1 ? 'w-full sm:w-3/4' : 'w-[85%] sm:w-[calc(50%-0.5rem)]'

                return (
                  <button
                    key={item.id}
                    type="button"
                    ref={(el) => {
                      cardRefs.current[idx] = el
                    }}
                    onClick={() => scrollToSlide(idx)}
                    aria-pressed={isSelected}
                    className={`shrink-0 snap-start text-left border-2 transition-all flex flex-col justify-between overflow-hidden min-h-[250px] ${widthClass} ${
                      isSelected
                        ? 'border-[#f59e0b] bg-[#181822] shadow-[4px_4px_0px_#e62429]'
                        : 'border-[#23232f] bg-[#121218] hover:border-[#f4f1ea]'
                    }`}
                  >
                    <div className="relative w-full h-36 bg-[#0a0a0c] border-b border-[#23232f] flex items-center justify-center overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <>
                          <span className="font-comic text-6xl text-[#23232f] select-none">
                            #{String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="absolute top-3 left-3 bg-[#e62429] text-[#f4f1ea] font-pixel text-[10px] px-2 py-0.5 uppercase">
                            {item.tag}
                          </span>
                        </>
                      )}
                    </div>

                    <div className="w-full p-4 flex items-end justify-between gap-3 flex-1">
                      <div className="min-w-0">
                        <h4 className="font-comic text-2xl sm:text-3xl text-[#f4f1ea] uppercase leading-none truncate">
                          {item.title}
                        </h4>
                        <span className="block font-mono text-[11px] text-[#f59e0b] mt-1">
                          {item.subtitle}
                        </span>
                        <p className="font-mono text-xs text-[#c8c4b9] mt-1.5 line-clamp-2">
                          {item.note}
                        </p>
                      </div>

                      <span
                        className={`w-8 h-8 shrink-0 flex items-center justify-center border-2 transition-colors ${
                          isSelected
                            ? 'bg-[#f59e0b] text-[#0a0a0c] border-[#f4f1ea]'
                            : 'bg-[#0a0a0c] text-[#f4f1ea] border-[#23232f]'
                        }`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Bottom Slider Controls */}
            <div className="mt-5 pt-4 border-t border-[#23232f] flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {items.map((item, idx) => {
                  const isCurrent = idx === slideIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Slide ${idx + 1}: ${item.title}`}
                      className={`h-2.5 transition-all ${
                        isCurrent
                          ? 'w-7 bg-[#f59e0b] border border-[#f4f1ea]'
                          : 'w-2.5 bg-[#23232f] hover:bg-[#a39f94]'
                      }`}
                    />
                  )
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(slideIndex - 1)}
                  disabled={items.length <= 1}
                  aria-label="Previous slide"
                  className="border-2 border-[#f4f1ea] bg-[#121218] hover:bg-[#e62429] disabled:opacity-40 disabled:hover:bg-[#121218] p-2 text-[#f4f1ea] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(slideIndex + 1)}
                  disabled={items.length <= 1}
                  aria-label="Next slide"
                  className="border-2 border-[#f4f1ea] bg-[#121218] hover:bg-[#e62429] disabled:opacity-40 disabled:hover:bg-[#121218] p-2 text-[#f4f1ea] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
