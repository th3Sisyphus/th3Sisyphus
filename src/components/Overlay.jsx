import React, { useState, useEffect } from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import InventoryVault from './InventoryVault'
import ProjectsSection from './ProjectsSection'
import QuestsSection from './QuestsSection'
import GardenSection from './GardenSection'
import TavernSection from './TavernSection'
import AnimeSection from './AnimeSection'
import ContactSection from './ContactSection'
import Footer from './Footer'

export default function Overlay({ gemCount, onMineBlock }) {
  const [activeSection, setActiveSection] = useState('hero')

  // Track active section for HUD highlight
  useEffect(() => {
    const sectionIds = ['hero', 'vault', 'projects', 'notes', 'quests', 'tavern', 'anime', 'contact']
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative z-10 w-full min-h-screen flex flex-col overflow-x-clip">
      {/* Top Wooden HUD Navigation Bar */}
      <Navbar gemCount={gemCount} activeSection={activeSection} />

      {/* Full-Bleed Illustrated Adventure Hero Backdrop (Sky + Dunes + Island + Fortress) */}
      <div
        aria-hidden="true"
        className="absolute top-14 left-0 right-0 h-[560px] pointer-events-none select-none overflow-hidden z-0"
      >
        <img
          src="/assets/kr/hero-backdrop.svg"
          alt=""
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Main Content Stage */}
      <main id="main" className="relative z-10 flex-1 pb-0">
        {/* Top Hero Crest + Wooden Showcase Frame sits over Hero Backdrop & top of Parchment */}
        <div className="relative max-w-[900px] mx-auto px-2 sm:px-4">
          {/* Parchment Sheet starts cleanly behind lower half of Hero Showcase Frame */}
          <div className="relative">
            {/* Background Parchment Scroll starting below the crest sky line */}
            <div
              aria-hidden="true"
              className="kr-parchment-column absolute inset-x-0 top-[290px] sm:top-[320px] bottom-0 rounded-t-xl pointer-events-none"
            >
              <span className="hidden md:block kr-torn-edge-left" />
              <span className="hidden md:block kr-torn-edge-right" />
            </div>

            {/* Decorative Edge-Breakout Realistic PNG Illustrations (Desktop lg/xl) */}
            <img
              src="/assets/kr/decor-shield.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -right-24 xl:-right-32 top-[150px] w-40 xl:w-48 z-20 rotate-[8deg] drop-shadow-[0_14px_20px_rgba(24,14,7,0.48)]"
            />
            <img
              src="/assets/kr/decor-rocket.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -right-28 xl:-right-36 top-[760px] w-52 xl:w-64 z-20 drop-shadow-[0_12px_18px_rgba(24,14,7,0.42)]"
            />
            <img
              src="/assets/kr/decor-rogue.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -left-24 xl:-left-32 top-[1020px] w-48 xl:w-56 z-20 drop-shadow-[0_12px_18px_rgba(24,14,7,0.42)]"
            />
            <img
              src="/assets/kr/decor-comet.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -left-28 xl:-left-36 top-[1520px] w-52 xl:w-64 z-20 drop-shadow-[0_10px_22px_rgba(16,150,190,0.45)]"
            />
            <img
              src="/assets/kr/decor-brew.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -left-24 xl:-left-32 bottom-8 w-48 xl:w-56 z-20 drop-shadow-[0_12px_18px_rgba(24,14,7,0.42)]"
            />
            <img
              src="/assets/kr/decor-dragon.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block pointer-events-none select-none absolute -right-28 xl:-right-36 bottom-2 w-56 xl:w-72 z-20 drop-shadow-[0_14px_22px_rgba(24,14,7,0.48)]"
            />

            {/* Foreground Parchment Sections */}
            <div className="relative z-10 pb-8">
              <HeroSection gemCount={gemCount} onMineBlock={onMineBlock} />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <InventoryVault />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <ProjectsSection />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <GardenSection />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <QuestsSection />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <TavernSection />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <AnimeSection />

              <div className="px-5 sm:px-10">
                <div className="kr-divider" />
              </div>

              <ContactSection />
            </div>
          </div>
        </div>
      </main>

      {/* Full-Width Dark Wood Footer */}
      <Footer />
    </div>
  )
}
