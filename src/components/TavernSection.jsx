import React, { useState } from 'react'
import { Disc3, ExternalLink } from 'lucide-react'
import { spotifyPlaylists } from '../data/portfolioData'

export default function TavernSection() {
  const [activeId, setActiveId] = useState(spotifyPlaylists[0].id)
  const active = spotifyPlaylists.find((p) => p.id === activeId) || spotifyPlaylists[0]

  return (
    <section id="tavern" className="relative py-8 sm:py-10 px-5 sm:px-10">
      <div className="text-center mb-6">
        <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#3a7d26] inline-flex items-center gap-1.5">
          <Disc3 className="w-3.5 h-3.5" />
          OFF-DUTY SOUNDTRACK // SPOTIFY
        </span>
        <h2 className="mt-1 kr-heading text-2xl sm:text-3xl uppercase">
          TAVERN RADIO
        </h2>
        <p className="mt-1 text-xs sm:text-[13px] text-[#574434] max-w-lg mx-auto">
          Daftar putar yang menemani sesi ngoding, eksperimen seduh kopi V60, dan jeda dari layar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left: Cassette Switcher */}
        <div className="md:col-span-5 rounded-xl bg-[#ede2cc] border-2 border-[#9e8666] shadow-[0_3px_0_#b59f7e] p-4 space-y-2.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7d532d] block pb-2 border-b border-dashed border-[#bfa988]">
            SELECT CASSETTE ({spotifyPlaylists.length} TAPES)
          </span>

          {spotifyPlaylists.map((playlist) => {
            const isSelected = playlist.id === active.id
            return (
              <button
                key={playlist.id}
                type="button"
                onClick={() => setActiveId(playlist.id)}
                aria-pressed={isSelected}
                className={`w-full text-left p-3 rounded-lg border-2 transition-all flex items-center justify-between gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#ffe26a] to-[#f2a822] border-[#24150a] shadow-[0_3px_0_#24150a]'
                    : 'bg-[#f6efe0] border-[#b59f7e] hover:border-[#3d291a]'
                }`}
              >
                <div>
                  <span className="font-mono text-[9.5px] font-bold text-[#7d4910] block">
                    {playlist.code}
                  </span>
                  <span className="font-display text-base text-[#2b1c11] leading-none block mt-0.5">
                    {playlist.title}
                  </span>
                </div>
                <span
                  className={`font-mono text-[9.5px] font-bold uppercase px-2 py-0.5 rounded border ${
                    isSelected
                      ? 'bg-[#2b1c11] text-[#ffe26a] border-[#2b1c11]'
                      : 'bg-[#e6d7bd] text-[#574434] border-[#b59f7e]'
                  }`}
                >
                  {isSelected ? 'LOADED' : 'PLAY'}
                </span>
              </button>
            )
          })}

          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full kr-btn-dark rounded-lg py-2 px-4 font-display text-xs tracking-wider inline-flex items-center justify-center gap-1.5"
          >
            OPEN IN SPOTIFY
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right: Wood-Framed Spotify Deck */}
        <div className="md:col-span-7 kr-wood-frame rounded-xl p-2.5">
          <div className="rounded-md overflow-hidden bg-[#141414] border border-[#8c6a43]">
            <iframe
              key={active.id}
              title={`${active.title} Spotify playlist`}
              src={`https://open.spotify.com/embed/playlist/${active.id}?utm_source=generator&theme=0`}
              width="100%"
              height="232"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="block w-full border-0 bg-[#141414]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
