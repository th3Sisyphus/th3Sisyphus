import React from 'react'
import { ArrowUp } from 'lucide-react'
import { playerProfile } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="relative z-20 w-full bg-gradient-to-b from-[#2b221c] to-[#16110e] border-t-[3px] border-[#6e5338] text-[#cbbca4]">
      <div className="max-w-[920px] mx-auto px-5 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        {/* Left Crest */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-b from-[#ffe26a] to-[#c47710] border-2 border-[#140c07] shadow-[0_2px_0_#0f0905] flex items-center justify-center font-display text-xl text-[#24150a]">
            D
          </div>
          <div>
            <span className="font-display text-sm tracking-wider text-[#f3e3c3] block leading-none">
              DURENZZ STUDIO
            </span>
            <span className="font-mono text-[10px] text-[#a39178]">
              @{playerProfile.handle} · {playerProfile.location}
            </span>
          </div>
        </div>

        {/* Center Copyright */}
        <p className="text-xs text-[#a89880]">
          Copyright &copy; {new Date().getFullYear()} {playerProfile.name}. All rights reserved.
        </p>

        {/* Back to Top */}
        <a
          href="#hero"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#231912] border border-[#6e5338] hover:border-[#ffe26a] text-[#e8d5b0] hover:text-[#ffe26a] font-mono text-[10.5px] font-bold uppercase transition"
        >
          TOP
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  )
}
