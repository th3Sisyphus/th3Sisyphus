import React, { useState } from 'react'
import { Github, Linkedin, Instagram, Mail, Play, Pickaxe, Sparkles } from 'lucide-react'
import { playerProfile } from '../data/portfolioData'

export default function HeroSection({ gemCount, onMineBlock }) {
  const [mineBurst, setMineBurst] = useState(false)
  const { name, handle, title, role, location, currentStatus, socials } = playerProfile

  const handleHeroPlay = () => {
    setMineBurst(true)
    onMineBlock?.()
    setTimeout(() => setMineBurst(false), 320)
    const target = document.getElementById('projects')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const sideTabs = [
    {
      id: 'github',
      label: 'GITHUB',
      href: socials.github,
      icon: Github,
      bg: 'from-[#4aa3df] to-[#236b9c]',
    },
    {
      id: 'linkedin',
      label: 'LINKEDIN',
      href: socials.linkedin,
      icon: Linkedin,
      bg: 'from-[#5072c0] to-[#2a447c]',
    },
    {
      id: 'instagram',
      label: 'INSTA',
      href: socials.instagram,
      icon: Instagram,
      bg: 'from-[#f7ba3e] to-[#c77912]',
    },
    {
      id: 'email',
      label: 'EMAIL',
      href: `mailto:${socials.email}`,
      icon: Mail,
      bg: 'from-[#e54d42] to-[#9c2119]',
    },
  ]

  return (
    <section id="hero" className="relative pt-20 sm:pt-24 pb-8 px-4 sm:px-8">
      {/* Ornate Crest Emblem overlapping top of Hero Wooden Frame */}
      <div className="relative z-20 flex flex-col items-center -mb-7 sm:-mb-9 select-none">
        <div className="relative flex flex-col items-center">
          {/* Shield & Curved Gold Ribbon */}
          <div className="relative px-8 sm:px-12 py-2.5 sm:py-3 rounded-xl bg-gradient-to-b from-[#ffe26a] via-[#f2a822] to-[#c47710] border-[4px] border-[#24150a] shadow-[0_6px_0_#24150a,0_12px_20px_rgba(24,14,7,0.4)]">
            <span className="kr-crest-text text-3xl sm:text-5xl text-[#fff8dc] leading-none block text-center">
              {title.toUpperCase()}
            </span>
          </div>
          {/* Sub-Ribbon Handle */}
          <div className="-mt-2.5 px-5 py-1 rounded-md bg-gradient-to-b from-[#62b846] to-[#347022] border-[3px] border-[#1e1208] shadow-[0_3px_0_#1e1208]">
            <span className="font-display text-xs sm:text-sm tracking-[0.18em] text-[#f4fbe6] drop-shadow-[0_1.5px_0_#183610] block">
              @{handle.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Main Wooden Showcase Frame + Attached Right Vertical Social Wood Dock */}
      <div className="relative z-10 max-w-[760px] mx-auto flex flex-col sm:flex-row items-stretch justify-center">
        {/* Heavy Beveled Wood Frame */}
        <div className="kr-wood-frame relative flex-1 rounded-xl sm:rounded-r-none p-3 sm:p-4">
          {/* 4 Corner Brass Rivets */}
          <span className="hidden sm:block absolute top-1.5 left-1.5 w-2.5 h-2.5 rounded-full bg-[#cfa366] border border-[#24150a]" />
          <span className="hidden sm:block absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#cfa366] border border-[#24150a]" />
          <span className="hidden sm:block absolute bottom-1.5 left-1.5 w-2.5 h-2.5 rounded-full bg-[#cfa366] border border-[#24150a]" />
          <span className="hidden sm:block absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#cfa366] border border-[#24150a]" />

          {/* Inner Showcase Screen */}
          <div className="relative rounded-md overflow-hidden border-2 border-[#8c6a43] bg-[#1a2c38] aspect-[16/10] sm:aspect-[16/9.4] flex flex-col justify-between group">
            {/* Hero Island Artwork */}
            <img
              src="/assets/hero-island.jpg"
              alt="Floating Island Excavation Scene"
              className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.72] group-hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#160f0a]/95 via-[#1a140f]/35 to-[#162733]/55" />

            {/* Top HUD Pills inside showcase */}
            <div className="relative z-10 flex items-center justify-between gap-2 p-3 sm:p-4">
              <span className="px-2.5 py-1 rounded bg-[#18110c]/85 border border-[#f2a822] text-[#ffe26a] font-mono text-[10px] sm:text-[11px] font-bold tracking-wider">
                GAME AI // NPC
              </span>
              <span className="px-2.5 py-1 rounded bg-[#18110c]/85 border border-[#6ee7f5] text-[#8cf2ff] font-mono text-[10px] sm:text-[11px] font-bold tracking-wider">
                FULL-STACK WEB
              </span>
            </div>

            {/* Center Play / Start Quest Button */}
            <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
              <button
                type="button"
                onClick={handleHeroPlay}
                aria-label="Explore projects and mine gems"
                className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-gradient-to-b from-[#ffe880] via-[#f2a822] to-[#c97810] border-[4px] border-[#24150a] shadow-[0_6px_16px_rgba(0,0,0,0.55),inset_0_2px_0_rgba(255,255,255,0.65)] flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 ${
                  mineBurst ? 'scale-110 ring-4 ring-[#ffe26a]/70' : ''
                }`}
              >
                <Play className="w-7 h-7 sm:w-8 sm:h-8 text-[#24150a] fill-[#24150a] ml-1" />
              </button>

              <h1 className="mt-3 sm:mt-4 kr-crest-text text-xl sm:text-3xl text-[#fff8e7] leading-tight">
                {name}
              </h1>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-[#ffe4a1] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
                {role} <span className="hidden sm:inline">· {location}</span>
              </p>
            </div>

            {/* Bottom Video-Style Scrubber Bar */}
            <div className="relative z-10 bg-[#140d09]/92 border-t border-[#6e5338]/70 px-3 sm:px-4 py-2 flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px]">
              <span className="text-[#e8d5b0] flex items-center gap-1.5 truncate">
                <Pickaxe className="w-3.5 h-3.5 text-[#f2a822] shrink-0" />
                CLICK ANYWHERE TO MINE GEMS ({gemCount.toLocaleString()})
              </span>
              <span className="text-[#ffe26a] font-bold shrink-0 hidden xs:inline">
                2D PARCHMENT EDITION
              </span>
            </div>
          </div>
        </div>

        {/* Attached Right Vertical Wood Dock (Social Tabs — horizontal on mobile) */}
        <div className="mt-2 sm:mt-3 sm:mb-3 sm:-ml-0.5 flex sm:flex-col items-center justify-center gap-2 p-2.5 rounded-xl sm:rounded-l-none bg-gradient-to-b from-[#4b3422] to-[#2e1e12] border-[3px] border-[#1a0f08] shadow-[4px_8px_18px_rgba(24,14,7,0.4)]">
          {sideTabs.map(({ id, label, href, icon: Icon, bg }) => (
            <a
              key={id}
              href={href}
              target={id === 'email' ? undefined : '_blank'}
              rel={id === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={label}
              className={`flex-1 sm:flex-none w-full sm:w-[62px] py-2 sm:h-[64px] rounded-lg bg-gradient-to-b ${bg} border-2 border-[#1a0f08] shadow-[inset_0_2px_0_rgba(255,255,255,0.35),0_3px_0_#1a0f08] flex flex-col items-center justify-center gap-0.5 text-white hover:brightness-110 active:translate-y-0.5 transition-all`}
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]" />
              <span className="font-mono text-[9px] font-bold tracking-wider uppercase leading-none">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Dark Engraved Wooden Status Plaque (Now Quest — replaces AD BANNER slot) */}
      <div className="max-w-[760px] mx-auto mt-5 rounded-lg bg-gradient-to-b from-[#4d3625] to-[#2b1c12] border-[3px] border-[#826040] shadow-[0_6px_14px_rgba(24,14,7,0.35),inset_0_1px_0_rgba(255,224,160,0.2)] px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 text-center sm:text-left">
        <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#d92b27] border-2 border-[#1a0f08] text-[#fff8e7] font-display text-xs tracking-wider shadow-[0_2px_0_#1a0f08]">
          <Sparkles className="w-3.5 h-3.5 text-[#ffe26a]" />
          NOW QUEST
        </span>
        <p className="text-xs sm:text-[13px] font-semibold text-[#efe0c2] leading-snug">
          Skripsi Behaviour Tree NPC (Blackboard) · {currentStatus.currentObsession}
        </p>
      </div>
    </section>
  )
}
