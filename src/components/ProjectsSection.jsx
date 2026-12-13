import React, { useMemo, useState } from 'react'
import { ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react'
import { projectsData, projectCategories } from '../data/portfolioData'

export default function ProjectsSection() {
  // Top Spotlight ("Featured Quests" — matches Kingdom Rush FEATURES band)
  const [featuredIdx, setFeaturedIdx] = useState(0)

  // Bottom Archive ("Project Archive" — matches Kingdom Rush SCREENSHOTS band)
  const [activeCategory, setActiveCategory] = useState('All')
  const [archiveIdx, setArchiveIdx] = useState(3) // Default highlight CBAM or first in filter

  const featured = projectsData[featuredIdx] || projectsData[0]

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? projectsData
        : projectsData.filter((p) => p.category === activeCategory),
    [activeCategory]
  )

  const archiveProject = filteredProjects[archiveIdx] || filteredProjects[0]

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setArchiveIdx(0)
  }

  return (
    <section id="projects" className="relative">
      {/* BAND 2: FEATURED QUESTS (Left Wooden Frame + Right Narrative & Pagination Dots) */}
      <div className="py-8 sm:py-10 px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          {/* Left: Wooden Framed Project Preview */}
          <div className="md:col-span-6">
            <div className="kr-wood-frame relative rounded-xl p-3">
              <span className="absolute top-1.5 left-1.5 w-2 h-2 rounded-full bg-[#cfa366] border border-[#24150a]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#cfa366] border border-[#24150a]" />
              <span className="absolute bottom-1.5 left-1.5 w-2 h-2 rounded-full bg-[#cfa366] border border-[#24150a]" />
              <span className="absolute bottom-1.5 right-1.5 w-2 h-2 rounded-full bg-[#cfa366] border border-[#24150a]" />

              <div className="relative rounded overflow-hidden border-2 border-[#8c6a43] bg-[#1a221d] aspect-[16/10.5] group">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160f0a]/95 via-[#160f0a]/65 to-transparent p-3 pt-8 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-display text-base sm:text-lg text-[#ffe26a] tracking-wide drop-shadow-[0_2px_0_#1a0f08] block leading-none">
                      {featured.title}
                    </span>
                    <span className="font-mono text-[10px] text-[#e6d7bd]">
                      {featured.subtitle}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#d92b27] border border-[#1a0f08] text-[#fff8e7] font-mono text-[9.5px] font-bold uppercase shrink-0">
                    #{String(featuredIdx + 1).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Featured Quests Narrative */}
          <div className="md:col-span-6 space-y-3">
            <div>
              <h2 className="kr-heading text-2xl sm:text-3xl uppercase leading-none">
                FEATURED QUESTS
              </h2>
              <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c4a19]">
                {featured.title} · {featured.category}
              </p>
            </div>

            <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4e3d2e]">
              {featured.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {featured.tech.slice(0, 6).map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded bg-[#e8dac0] border border-[#9e8666] text-[#3d291a] font-mono text-[10.5px] font-bold"
                >
                  {t}
                </span>
              ))}
              {featured.tech.length > 6 && (
                <span className="px-2 py-0.5 rounded bg-[#dfd0b3] border border-[#9e8666] text-[#5e442c] font-mono text-[10.5px] font-bold">
                  +{featured.tech.length - 6}
                </span>
              )}
            </div>

            {/* Action & Pagination Dots Row */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFeaturedIdx((prev) => (prev - 1 + projectsData.length) % projectsData.length)
                  }
                  aria-label="Previous featured project"
                  className="w-7 h-7 rounded-full bg-[#e5d6ba] border-2 border-[#6e563d] text-[#2b1c11] flex items-center justify-center hover:bg-[#f2a822]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-1.5">
                  {projectsData.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setFeaturedIdx(idx)}
                      aria-label={`View ${p.title}`}
                      className={`rounded-full border transition-all ${
                        idx === featuredIdx
                          ? 'w-3 h-3 bg-[#f2a822] border-[#3d250f]'
                          : 'w-2.5 h-2.5 bg-[#d7c8ae] border-[#8f7d63] hover:bg-[#c9b591]'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setFeaturedIdx((prev) => (prev + 1) % projectsData.length)}
                  aria-label="Next featured project"
                  className="w-7 h-7 rounded-full bg-[#e5d6ba] border-2 border-[#6e563d] text-[#2b1c11] flex items-center justify-center hover:bg-[#f2a822]"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <a
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
                className="kr-btn-dark rounded-md px-3.5 py-1.5 font-display text-xs tracking-wider inline-flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                VIEW REPO
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Parchment Divider between Band 2 & Band 3 */}
      <div className="px-5 sm:px-10">
        <div className="kr-divider" />
      </div>

      {/* BAND 3: PROJECT ARCHIVE (Left Category Gold/Stone Buttons + Right Sleek Tablet Device Frame) */}
      <div className="py-8 sm:py-10 px-5 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          {/* Left: Category Switcher Buttons (matching MOBILE / FLASH in reference) */}
          <div className="md:col-span-5 space-y-3.5">
            <h2 className="kr-heading text-2xl sm:text-3xl uppercase leading-none">
              PROJECT ARCHIVE
            </h2>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#574434]">
              Pilih kategori proyek untuk melihat arsip aplikasi web full-stack, sistem NLP, dan
              eksperimen Game AI.
            </p>

            {/* Stacked Beveled Filter Buttons */}
            <div className="flex flex-col gap-2.5 max-w-[240px]" role="tablist" aria-label="Project categories">
              {projectCategories.map((cat) => {
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`w-full py-2 px-4 rounded-lg font-display text-sm tracking-wider uppercase text-center ${
                      isActive ? 'kr-btn-gold' : 'kr-btn-stone'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            {/* Archive Pagination Dots */}
            <div className="pt-1 flex items-center gap-2 flex-wrap">
              {filteredProjects.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setArchiveIdx(idx)}
                  aria-label={`Select ${proj.title}`}
                  className={`rounded-full border transition-all ${
                    idx === archiveIdx
                      ? 'w-3 h-3 bg-[#f2a822] border-[#3d250f]'
                      : 'w-2.5 h-2.5 bg-[#d7c8ae] border-[#8f7d63] hover:bg-[#c9b591]'
                  }`}
                />
              ))}
              <span className="ml-1 font-mono text-[10.5px] font-bold text-[#7d6852]">
                {archiveIdx + 1} / {filteredProjects.length}
              </span>
            </div>
          </div>

          {/* Right: Dark Tablet Bezel Showcase */}
          <div className="md:col-span-7">
            <div className="rounded-[20px] bg-gradient-to-b from-[#33302d] to-[#141312] border-[3px] border-[#4e4943] shadow-[0_14px_28px_rgba(24,14,7,0.42)] p-3.5 sm:p-4 relative">
              {/* Subtle tablet camera dot */}
              <span className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#4a4642]" />

              <div className="rounded-lg overflow-hidden border-2 border-[#0a0a0a] bg-[#16242e]">
                {/* Top Preview Image */}
                <div className="relative aspect-[16/9.5] overflow-hidden bg-[#121c24]">
                  <img
                    src={archiveProject.image}
                    alt={`${archiveProject.title} archive screenshot`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[#101c24]/90 border border-[#6ee7f5]/60 text-[#8cf2ff] font-mono text-[10px] font-bold uppercase">
                      {archiveProject.category}
                    </span>
                    <a
                      href={archiveProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-0.5 rounded bg-[#f2a822] border border-[#1a0f08] text-[#24150a] font-mono text-[10px] font-extrabold uppercase inline-flex items-center gap-1 hover:bg-[#ffe26a]"
                    >
                      GITHUB
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                {/* Bottom Caption Deck inside Tablet */}
                <div className="p-3.5 bg-[#121c24] border-t border-[#2d4454]">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg text-[#fff7e6] tracking-wide leading-tight">
                      {archiveProject.title}
                    </h3>
                    <span className="font-mono text-[10px] text-[#ffe26a] shrink-0">
                      {archiveProject.subtitle}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#c6dce6] line-clamp-2">
                    {archiveProject.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1">
                    {archiveProject.tech.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="px-2 py-0.5 rounded bg-[#1d303d] border border-[#3a5c73] text-[#d6edf7] font-mono text-[9.5px]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
