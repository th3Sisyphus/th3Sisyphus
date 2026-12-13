import React, { useState } from 'react'
import { Menu, X, Gem, Home } from 'lucide-react'

export default function Navbar({ gemCount = 1450, activeSection = 'hero' }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navLinks = [
    { href: '#vault', label: 'Bio & Tech', id: 'vault' },
    { href: '#projects', label: 'Projects', id: 'projects' },
    { href: '#notes', label: 'Research', id: 'notes' },
    { href: '#quests', label: 'Quests', id: 'quests' },
    { href: '#tavern', label: 'Tavern', id: 'tavern' },
    { href: '#anime', label: 'Anime', id: 'anime' },
  ]

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-[#543d2a] via-[#362417] to-[#23170f] border-b-[3px] border-[#8c6a43] shadow-[0_6px_18px_rgba(20,11,5,0.45)]">
      <div className="max-w-[980px] mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
        {/* Left: Home Crest + Explore Links */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <a
            href="#hero"
            aria-label="Back to top"
            className="w-9 h-8 rounded-md bg-gradient-to-b from-[#6b4e35] to-[#3c291b] border border-[#a67e50] flex items-center justify-center text-[#ffd54f] hover:brightness-110 transition shrink-0 shadow-[inset_0_1px_0_rgba(255,235,180,0.3)]"
          >
            <Home className="w-4 h-4" />
          </a>

          <span className="hidden md:inline font-mono text-[10px] font-bold uppercase tracking-widest text-[#d9c39b] shrink-0">
            EXPLORE:
          </span>

          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3 py-1 rounded text-[11px] font-bold uppercase tracking-wider border transition-all ${
                    isActive
                      ? 'bg-[#3d2818] text-[#ffe26a] border-[#f2a822] shadow-[inset_0_1px_0_rgba(255,226,106,0.35)]'
                      : 'bg-[#1a120d] text-[#f5eedd] border-[#6e5338] hover:border-[#f2a822] hover:text-[#ffe26a]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Compact mobile brand label */}
          <a
            href="#hero"
            className="lg:hidden font-display text-lg tracking-wider text-[#ffe26a] truncate drop-shadow-[0_2px_0_#1a0f08]"
          >
            DURENZZ
          </a>
        </div>

        {/* Right: Gems Counter & Contact CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            className="kr-btn-gold rounded-md px-3 py-1 text-[11px] sm:text-xs font-display tracking-wider inline-flex items-center gap-1.5"
          >
            <Gem className="w-3.5 h-3.5 text-[#7a3f06] shrink-0" />
            <span>{gemCount.toLocaleString()}</span>
            <span className="hidden sm:inline opacity-60">|</span>
            <span className="hidden sm:inline">CONTACT</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-8 rounded-md bg-[#1c130d] border border-[#8c6a43] text-[#f5eedd] flex items-center justify-center hover:border-[#ffe26a]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4 text-[#f05a4f]" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Wooden Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#24170f] border-t border-[#6e5338] px-4 py-3 space-y-1.5 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3.5 py-2 rounded bg-[#18100a] border border-[#5d422b] text-[#f5eedd] hover:border-[#f2a822] hover:text-[#ffe26a] font-bold text-xs uppercase tracking-wider"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block kr-btn-gold rounded px-3.5 py-2 text-center font-display text-sm tracking-wider"
          >
            GET SOCIAL &amp; CONTACT
          </a>
        </div>
      )}
    </header>
  )
}
