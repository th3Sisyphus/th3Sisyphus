import React, { useState } from 'react'
import { Disc3, ExternalLink } from 'lucide-react'
import { spotifyPlaylists } from '../data/portfolioData'

export default function TavernSection() {
  const [activeId, setActiveId] = useState(spotifyPlaylists[0].id)
  const active = spotifyPlaylists.find((p) => p.id === activeId) || spotifyPlaylists[0]

  return (
    <section id="tavern" className="relative py-28 border-t-2 border-[#23232f] bg-[#0a0a0c]/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-14 border-l-4 border-[#22c55e] pl-4 sm:pl-6">
          <span className="text-[#22c55e] font-pixel text-xs tracking-wider uppercase flex items-center gap-2 mb-1">
            <Disc3 className="w-4 h-4" />
            Off-Duty Soundtrack // Spotify
          </span>
          <h2 className="font-comic text-4xl sm:text-6xl text-[#f4f1ea] uppercase tracking-wide leading-none">
            Tavern Radio
          </h2>
          <p className="mt-2 text-[#c8c4b9] font-mono text-sm max-w-xl">
            Daftar putar yang menemani sesi ngoding, seduh V60, dan waktu istirahat di luar layar.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Playlist Switcher */}
          <div className="lg:col-span-5">
            <div className="border-2 border-[#f4f1ea] bg-[#0a0a0c] p-6 shadow-[6px_6px_0px_#22c55e]">
              <span className="font-pixel text-xs text-[#22c55e] tracking-wider uppercase block pb-3 mb-4 border-b border-[#23232f]">
                SELECT CASSETTE // {spotifyPlaylists.length} TAPES
              </span>

              <div className="space-y-3">
                {spotifyPlaylists.map((playlist) => {
                  const isSelected = playlist.id === active.id
                  return (
                    <button
                      key={playlist.id}
                      type="button"
                      onClick={() => setActiveId(playlist.id)}
                      aria-pressed={isSelected}
                      className={`w-full text-left p-4 transition-all flex items-center justify-between gap-3 border-2 ${
                        isSelected
                          ? 'bg-[#181822] border-[#22c55e] shadow-[4px_4px_0px_#f59e0b] -translate-x-0.5 -translate-y-0.5'
                          : 'bg-[#121218] border-[#23232f] hover:border-[#f4f1ea] hover:bg-[#15151e]'
                      }`}
                    >
                      <div>
                        <span className="font-pixel text-[10px] text-[#f59e0b] block">
                          {playlist.code}
                        </span>
                        <span className="font-comic text-2xl text-[#f4f1ea] uppercase tracking-wide leading-none mt-1 block">
                          {playlist.title}
                        </span>
                      </div>

                      <span
                        className={`font-pixel text-[10px] px-2 py-0.5 border uppercase shrink-0 ${
                          isSelected
                            ? 'bg-[#0a0a0c] text-[#22c55e] border-[#22c55e]'
                            : 'bg-[#0a0a0c] text-[#a39f94] border-[#23232f]'
                        }`}
                      >
                        {isSelected ? 'NOW LOADED' : 'LOAD'}
                      </span>
                    </button>
                  )
                })}
              </div>

              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#121218] hover:bg-[#181822] text-[#f4f1ea] font-comic text-xl uppercase tracking-wider border-2 border-[#f4f1ea] shadow-[4px_4px_0px_#22c55e] active:translate-x-0.5 active:translate-y-0.5 transition-all"
              >
                Open in Spotify
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Spotify Embed Deck */}
          <div className="lg:col-span-7">
            <div className="border-2 border-[#f4f1ea] bg-[#0a0a0c] shadow-[6px_6px_0px_#e62429]">
              <div className="px-4 py-2.5 bg-[#121218] border-b-2 border-[#23232f] flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 font-pixel text-[11px] text-[#22c55e] uppercase">
                  <span className="w-2 h-2 bg-[#22c55e] inline-block" />
                  TAVERN DECK · {active.code}
                </span>
                <span className="font-pixel text-[10px] text-[#a39f94] uppercase">
                  SPOTIFY EMBED
                </span>
              </div>

              <div className="p-3 bg-[#0a0a0c]">
                <iframe
                  key={active.id}
                  title={`${active.title} Spotify playlist`}
                  src={`https://open.spotify.com/embed/playlist/${active.id}?utm_source=generator&theme=0`}
                  width="100%"
                  height="352"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="block w-full border-0 bg-[#121218]"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
