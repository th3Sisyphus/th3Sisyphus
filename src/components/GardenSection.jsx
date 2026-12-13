import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BookOpen, X, ArrowUpRight, Sprout } from 'lucide-react'
import { fieldNotesData, fieldNoteCategories } from '../data/portfolioData'

const THESIS_CARD = {
  id: 'thesis-bt-npc',
  title: 'Pengembangan Context-Aware Behaviour Tree Berbasis Blackboard untuk Pengambilan Keputusan Companion NPC',
  date: '2026-12-10',
  category: 'Game AI & Tech',
  status: 'Active Thesis',
  summary:
    'Riset skripsi Game AI: menggabungkan struktur Behaviour Tree adaptif dengan memori bersama Blackboard agar Companion NPC merespons konteks lingkungan secara dinamis.',
  content: `Topik skripsi ini berfokus pada bagaimana Companion NPC dalam video game dapat mengambil keputusan yang lebih kontekstual dan tidak terasa kaku atau berulang.

Dengan memadukan Behaviour Tree dan arsitektur Blackboard, setiap node perilaku membaca status dunia, posisi pemain, ancaman sekitar, serta sumber daya secara terpusat sebelum mengeksekusi aksi.

Pendekatan ini menjaga tree tetap modular, mudah di-debug, serta fleksibel untuk dikembangkan pada berbagai skenario permainan.`,
}

function formatDate(iso) {
  const d = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}

function ReaderModal({ note, onClose }) {
  const closeRef = useRef(null)
  const paragraphs = note.content.split(/\n{2,}/).filter(Boolean)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousBodyOverflow
      if (previousFocus && previousFocus.focus) previousFocus.focus()
    }
  }, [onClose])

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[#1a1009]/85 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      data-lenis-prevent
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reader-title"
        className="w-full max-w-2xl max-h-[86vh] flex flex-col rounded-xl overflow-hidden border-[4px] border-[#24150a] bg-[#f6efe0] shadow-[0_18px_40px_rgba(0,0,0,0.6)] text-[#2b1c11]"
      >
        {/* Wooden Dialog Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-3 bg-gradient-to-b from-[#4f3826] to-[#2e1e13] border-b-[3px] border-[#1a0f08]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className="px-2.5 py-0.5 rounded bg-[#ffe26a] text-[#24150a] font-bold uppercase border border-[#1a0f08]">
              {note.category}
            </span>
            <span className="text-[#d9c39b] uppercase">{note.status}</span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#d92b27] hover:bg-[#ef3a36] text-[#fff8e7] font-display text-xs tracking-wider border-2 border-[#1a0f08]"
          >
            <X className="w-3.5 h-3.5" />
            CLOSE
          </button>
        </div>

        {/* Parchment Dialog Body */}
        <div className="overflow-y-auto px-6 sm:px-8 py-7" data-lenis-prevent>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c4a19]">
            Logged · {formatDate(note.date)}
          </p>
          <h3 id="reader-title" className="mt-2 kr-heading text-2xl sm:text-3xl leading-tight">
            {note.title}
          </h3>
          <p className="mt-4 text-sm font-semibold text-[#574434] border-l-4 border-[#d92b27] pl-4 bg-[#ece1cb] py-2.5 pr-3 rounded-r">
            {note.summary}
          </p>

          <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-[1.8] text-[#3b2c20]">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default function GardenSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openNote, setOpenNote] = useState(null)

  const allNotes = useMemo(() => [THESIS_CARD, ...fieldNotesData], [])

  const visibleNotes = useMemo(
    () =>
      activeCategory === 'All'
        ? allNotes
        : allNotes.filter((n) => n.category === activeCategory),
    [activeCategory, allNotes]
  )

  const closeNote = useCallback(() => setOpenNote(null), [])

  return (
    <section id="notes" className="relative py-8 sm:py-10 px-5 sm:px-10">
      {/* Top Split: Fanned Comic & Thesis Stack (Left) + Research Overview (Right) — mirroring SPECIAL FEATURES: COMIC BOOK */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Fanned 3-Card Comic Stack */}
        <div className="md:col-span-5 flex items-center justify-center py-4">
          <div className="relative w-[270px] sm:w-[300px] h-[240px]">
            {/* Warm Golden Aura behind stack */}
            <div className="absolute -top-4 right-4 w-36 h-36 rounded-full bg-[#ffd54f]/40 blur-2xl pointer-events-none" />

            {/* Back Left Card: V60 Brew Log */}
            <button
              type="button"
              onClick={() => setOpenNote(fieldNotesData[0] || THESIS_CARD)}
              className="absolute left-0 top-7 w-[136px] h-[186px] -rotate-12 hover:-rotate-6 hover:-translate-y-1 transition-all rounded-lg bg-gradient-to-b from-[#6f4e37] to-[#3d281a] border-[3px] border-[#1e120a] shadow-[0_8px_16px_rgba(24,14,7,0.38)] p-3 text-left flex flex-col justify-between"
            >
              <span className="font-mono text-[8.5px] font-bold uppercase text-[#ffe26a]">
                FIELD NOTE
              </span>
              <span className="font-display text-sm text-[#fff5e4] leading-tight">
                V60 BREW LOGBOOK
              </span>
              <span className="font-mono text-[8.5px] text-[#dfccb0]">Coffee &amp; Music</span>
            </button>

            {/* Back Right Card: Guild & Architecture */}
            <a
              href="#quests"
              className="absolute right-0 top-6 w-[136px] h-[186px] rotate-12 hover:rotate-6 hover:-translate-y-1 transition-all rounded-lg bg-gradient-to-b from-[#2e634c] to-[#183629] border-[3px] border-[#14241c] shadow-[0_8px_16px_rgba(24,14,7,0.38)] p-3 text-left flex flex-col justify-between"
            >
              <span className="font-mono text-[8.5px] font-bold uppercase text-[#9ef0b8]">
                GUILD LOG
              </span>
              <span className="font-display text-sm text-[#f2fff6] leading-tight">
                UKDW &amp; V-TEKI QUESTS
              </span>
              <span className="font-mono text-[8.5px] text-[#b7dec5]">6-Mo Internship</span>
            </a>

            {/* Front Hero Comic Cover: Thesis Issue #01 */}
            <button
              type="button"
              onClick={() => setOpenNote(THESIS_CARD)}
              className="absolute left-1/2 -translate-x-1/2 top-2 w-[166px] h-[212px] -rotate-3 hover:rotate-0 hover:-translate-y-1.5 transition-all rounded-lg bg-gradient-to-b from-[#e62429] via-[#9e1418] to-[#241612] border-[4px] border-[#1a0e0a] shadow-[0_12px_24px_rgba(24,14,7,0.52)] p-3.5 text-left flex flex-col justify-between z-10 overflow-hidden"
            >
              <img
                src="/assets/research-indo-nlp.jpg"
                alt="Behaviour Tree Research Cover"
                className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity pointer-events-none"
              />
              <span className="relative z-10 inline-block self-start px-2 py-0.5 rounded bg-[#ffe066] border border-[#1a0e0a] font-display text-[10px] text-[#1a0e0a] tracking-wide">
                SKRIPSI ISSUE #01
              </span>
              <div className="relative z-10">
                <span className="font-display text-xl text-[#fff8e7] leading-tight drop-shadow-[0_2px_0_#1a0e0a] block">
                  BEHAVIOUR TREE NPC
                </span>
                <span className="mt-1.5 font-mono text-[8.5px] font-bold text-[#f5d0a9] block leading-snug">
                  CONTEXT-AWARE BLACKBOARD AI
                </span>
              </div>
              <span className="relative z-10 font-mono text-[9px] font-bold text-[#ffe26a] inline-flex items-center gap-1">
                CLICK TO READ <ArrowUpRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        </div>

        {/* Right: Research & Field Notes Overview */}
        <div className="md:col-span-7 space-y-3">
          <div>
            <h2 className="kr-heading text-2xl sm:text-3xl uppercase leading-none">
              RESEARCH &amp; FIELD NOTES
            </h2>
            <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#9c1b24]">
              CONTEXT-AWARE BEHAVIOUR TREE NPC · DIGITAL GARDEN
            </p>
          </div>

          <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4e3d2e]">
            Riset skripsi Game AI: <strong>Pengembangan Context-Aware Behaviour Tree Berbasis Blackboard untuk Pengambilan Keputusan Companion NPC</strong>.
          </p>
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#574434]">
            Klik kartu di bawah atau sampul komik di samping untuk membuka pembaca artikel bergaya perkamen.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOpenNote(THESIS_CARD)}
              className="kr-btn-dark rounded-lg px-4 py-2 font-display text-xs tracking-wider inline-flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#ffe26a]" />
              READ THESIS BRIEF
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Clickable Field Notes Cards */}
      <div className="mt-7 pt-5 border-t border-dashed border-[#c4b192]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#7d532d] inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5 text-[#3a7d26]" />
            FILTER FIELD NOTES
          </span>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Field notes categories">
            {fieldNoteCategories.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1 rounded text-[10.5px] font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'kr-btn-gold'
                      : 'bg-[#ebe0ca] text-[#4e3d2e] border border-[#b59f7e] hover:border-[#3d291a]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {visibleNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleNotes.map((note) => (
              <button
                key={note.id}
                type="button"
                onClick={() => setOpenNote(note)}
                className="text-left rounded-lg bg-[#ede2cc] hover:bg-[#e7d8bc] border-2 border-[#9e8666] hover:border-[#3d291a] shadow-[0_3px_0_#b59f7e] hover:shadow-[0_3px_0_#3d291a] p-4 transition-all group flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="px-2 py-0.5 rounded bg-[#3d291a] text-[#ffe26a] font-bold uppercase">
                      {note.category}
                    </span>
                    <span className="text-[#7d6852]">{formatDate(note.date)}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base sm:text-lg text-[#2b1c11] leading-snug group-hover:text-[#9c1b24] transition-colors">
                    {note.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#574434] leading-relaxed line-clamp-2">
                    {note.summary}
                  </p>
                </div>
                <span className="font-mono text-[10.5px] font-bold uppercase text-[#8c4a19] inline-flex items-center gap-1">
                  Baca catatan lengkap
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-[#ede2cc] border-2 border-dashed border-[#b59f7e] p-5 text-center text-xs font-mono text-[#7d6852]">
            Belum ada catatan pada kategori "{activeCategory}".
          </div>
        )}
      </div>

      {openNote && <ReaderModal note={openNote} onClose={closeNote} />}
    </section>
  )
}
