import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Coffee, Cpu, Music, Gamepad2, Package } from 'lucide-react'
import { inventoryData, playerProfile } from '../data/portfolioData'

const SEAL_STYLES = [
  {
    shape: 'rounded-full',
    bg: 'from-[#ffe270] to-[#d48817]',
    border: 'border-[#3b220b]',
    titleColor: 'text-[#2b1608]',
    subColor: 'text-[#4d2c0b]',
    short: 'WEB CORE',
    sub: 'HTML CSS JS',
  },
  {
    shape: 'rounded-full',
    bg: 'from-[#ffe270] to-[#d48817]',
    border: 'border-[#3b220b]',
    titleColor: 'text-[#2b1608]',
    subColor: 'text-[#4d2c0b]',
    short: 'NODE.JS',
    sub: 'RUNTIME',
  },
  {
    shape: 'rounded-xl',
    bg: 'from-[#e63946] to-[#9c1b24]',
    border: 'border-[#2b1608]',
    titleColor: 'text-[#fff7e8]',
    subColor: 'text-[#ffd2d5]',
    short: 'LARAVEL',
    sub: 'PHP STACK',
  },
  {
    shape: 'rounded-xl',
    bg: 'from-[#3b7dd8] to-[#204b8a]',
    border: 'border-[#1a2438]',
    titleColor: 'text-[#f5faff]',
    subColor: 'text-[#bfe0ff]',
    short: 'PYTHON',
    sub: 'GAME AI',
  },
  {
    shape: 'rounded-xl',
    bg: 'from-[#e67e22] to-[#a64b0c]',
    border: 'border-[#2b1608]',
    titleColor: 'text-[#fff7eb]',
    subColor: 'text-[#ffe0b2]',
    short: 'MARIADB',
    sub: 'SQL DB',
  },
  {
    shape: 'rounded-xl',
    bg: 'from-[#4ca64c] to-[#296929]',
    border: 'border-[#142e14]',
    titleColor: 'text-[#f2fff2]',
    subColor: 'text-[#c4f5c4]',
    short: 'POSTGRES',
    sub: 'RELATIONAL',
  },
]

const VAULT_TABS = [
  { id: 'techArsenal', label: 'Tech Arsenal' },
  { id: 'personalGear', label: 'Personal Gear' },
  { id: 'tavernLogs', label: 'Tavern Logs' },
]

export default function InventoryVault() {
  const [bioIdx, setBioIdx] = useState(0)
  const [activeTab, setActiveTab] = useState('techArsenal')
  const [selectedId, setSelectedId] = useState(inventoryData.techArsenal[0].id)

  const bioSlides = [
    {
      label: playerProfile.name.toUpperCase(),
      quote: `"${playerProfile.bioShort}"`,
    },
    {
      label: 'SKRIPSI GAME AI',
      quote:
        '"Sedang mendalami Pengembangan Context-Aware Behaviour Tree Berbasis Blackboard untuk Pengambilan Keputusan Companion NPC."',
    },
    {
      label: playerProfile.location.toUpperCase(),
      quote: `"Saat jauh dari editor kode: ${playerProfile.hobbies.join(', ')}. Obsesi terkini: ${playerProfile.currentStatus.currentObsession}."`,
    },
    {
      label: 'PRINSIP KERJA',
      quote:
        '"Menjaga kode tetap terstruktur, arsitektur database rapi, dan kolaborasi tim berjalan ringan dari konsep sampai rilis."',
    },
  ]

  const currentBio = bioSlides[bioIdx]
  const currentItems = inventoryData[activeTab] || []
  const inspectedItem = currentItems.find((item) => item.id === selectedId) || currentItems[0]

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    const first = inventoryData[tabId]?.[0]
    if (first) setSelectedId(first.id)
  }

  const getTabIcon = (category = '') => {
    const c = category.toLowerCase()
    if (c.includes('coffee')) return <Coffee className="w-4 h-4 text-[#8c4a19]" />
    if (c.includes('music') || c.includes('instrument') || c.includes('audio'))
      return <Music className="w-4 h-4 text-[#8c4a19]" />
    if (c.includes('game')) return <Gamepad2 className="w-4 h-4 text-[#8c4a19]" />
    if (c.includes('workstation')) return <Cpu className="w-4 h-4 text-[#8c4a19]" />
    return <Package className="w-4 h-4 text-[#8c4a19]" />
  }

  return (
    <section id="vault" className="relative py-8 sm:py-10 px-5 sm:px-10">
      {/* Top 2-Column Split: Player Bio (Left) + Tech Arsenal Seals (Right) — mirroring Reviews + Our Awards! */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-start">
        {/* Left: Player Bio Carousel */}
        <div className="flex flex-col items-center text-center">
          <h2 className="kr-heading text-2xl sm:text-3xl uppercase">PLAYER BIO</h2>

          <div className="mt-4 w-full flex items-center justify-between gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setBioIdx((prev) => (prev - 1 + bioSlides.length) % bioSlides.length)}
              aria-label="Previous bio note"
              className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-b from-[#786857] to-[#4f4337] border-2 border-[#2b1c11] text-[#f6efe0] flex items-center justify-center hover:brightness-110 active:translate-y-0.5 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4e3d2e] min-h-[96px] flex items-center justify-center px-1">
              {currentBio.quote}
            </p>

            <button
              type="button"
              onClick={() => setBioIdx((prev) => (prev + 1) % bioSlides.length)}
              aria-label="Next bio note"
              className="w-8 h-8 shrink-0 rounded-full bg-gradient-to-b from-[#786857] to-[#4f4337] border-2 border-[#2b1c11] text-[#f6efe0] flex items-center justify-center hover:brightness-110 active:translate-y-0.5 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Stone Pill Badge */}
          <div className="mt-4 px-5 py-1.5 rounded-full bg-gradient-to-b from-[#6d6257] to-[#443b32] border-2 border-[#231a12] shadow-[0_3px_0_#231a12] text-[#f6efe0] font-bold text-[11px] tracking-wider uppercase">
            {currentBio.label}
          </div>

          {/* Pagination Dots */}
          <div className="mt-4 flex items-center gap-2" role="tablist" aria-label="Bio slides">
            {bioSlides.map((slide, idx) => (
              <button
                key={slide.label}
                type="button"
                onClick={() => setBioIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                aria-selected={idx === bioIdx}
                className={`rounded-full border transition-all ${
                  idx === bioIdx
                    ? 'w-3 h-3 bg-[#f2a822] border-[#3d250f]'
                    : 'w-2.5 h-2.5 bg-[#d7c8ae] border-[#8f7d63] hover:bg-[#c9b591]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: Tech Arsenal Equal-Tier Medieval Seals (ZERO level bars / percentages!) */}
        <div className="flex flex-col items-center text-center">
          <h2 className="kr-heading text-2xl sm:text-3xl uppercase">TECH ARSENAL!</h2>

          {/* Vault Tab Switcher */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label="Vault categories">
            {VAULT_TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'kr-btn-gold'
                      : 'bg-[#e6d7bd] text-[#4e3d2e] border-2 border-[#9e8666] hover:border-[#3d291a]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Tech Arsenal Seals Grid (Equal-Tier Badges) */}
          {activeTab === 'techArsenal' ? (
            <div className="mt-4 grid grid-cols-3 gap-3 justify-items-center w-full max-w-[340px]">
              {inventoryData.techArsenal.map((tech, idx) => {
                const style = SEAL_STYLES[idx % SEAL_STYLES.length]
                const isSelected = inspectedItem?.id === tech.id
                return (
                  <button
                    key={tech.id}
                    type="button"
                    onClick={() => setSelectedId(tech.id)}
                    aria-pressed={isSelected}
                    className={`w-[88px] h-[72px] ${style.shape} bg-gradient-to-b ${style.bg} border-[3px] ${style.border} shadow-[0_4px_0_rgba(36,21,10,0.65),inset_0_2px_0_rgba(255,255,255,0.35)] flex flex-col items-center justify-center px-1.5 transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${
                      isSelected ? 'ring-2 ring-[#2b1c11] ring-offset-2 ring-offset-[#f6efe0] scale-105' : ''
                    }`}
                  >
                    <span className={`font-display text-xs leading-tight tracking-wide ${style.titleColor}`}>
                      {style.short}
                    </span>
                    <span className={`font-sans text-[8.5px] font-extrabold uppercase tracking-wider mt-0.5 ${style.subColor}`}>
                      {style.sub}
                    </span>
                  </button>
                )
              })}
            </div>
          ) : (
            /* Personal Gear & Tavern Logs Interactive Grid */
            <div className="mt-4 grid grid-cols-2 gap-2.5 w-full">
              {currentItems.map((item) => {
                const isSelected = inspectedItem?.id === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-3 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'bg-[#e6d5b8] border-[#3d291a] shadow-[0_3px_0_#3d291a]'
                        : 'bg-[#efe6d4] border-[#b59f7e] hover:border-[#5d422b]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      {getTabIcon(item.category)}
                      <span className="font-mono text-[9.5px] font-bold uppercase text-[#8c4a19]">
                        {item.category}
                      </span>
                    </div>
                    <p className="font-display text-sm text-[#2b1c11] leading-snug">
                      {item.name}
                    </p>
                  </button>
                )
              })}
            </div>
          )}

          {/* Compact Inspector Caption Strip */}
          {inspectedItem && (
            <div className="mt-4 w-full rounded-lg bg-[#ece1cb] border-2 border-[#b59f7e] px-3.5 py-2.5 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm text-[#2b1c11] tracking-wide">
                  {inspectedItem.name}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#dfd0b3] text-[#5e442c] border border-[#b59f7e]">
                  {inspectedItem.tag || inspectedItem.category}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#574434] leading-relaxed">
                {inspectedItem.desc}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
