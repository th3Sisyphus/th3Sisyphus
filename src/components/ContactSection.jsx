import React, { useState } from 'react'
import { Github, Linkedin, Instagram, Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react'
import { playerProfile } from '../data/portfolioData'

export default function ContactSection() {
  const [showForm, setShowForm] = useState(false)
  const [sender, setSender] = useState('')
  const [payload, setPayload] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const { socials } = playerProfile

  const socialButtons = [
    {
      id: 'github',
      label: 'GitHub',
      href: socials.github,
      icon: Github,
      bg: 'from-[#5ac8fa] to-[#2376a8]',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: socials.linkedin,
      icon: Linkedin,
      bg: 'from-[#5b7fd1] to-[#2c4885]',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: socials.instagram,
      icon: Instagram,
      bg: 'from-[#ffca4b] to-[#d68012]',
    },
    {
      id: 'email',
      label: 'Email',
      href: `mailto:${socials.email}`,
      icon: Mail,
      bg: 'from-[#f05a4f] to-[#a6231b]',
    },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Portfolio Message] From: ${sender}`)
    const body = encodeURIComponent(`Pengirim: ${sender}\n\nPesan:\n${payload}`)
    window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative py-8 sm:py-12 px-5 sm:px-10">
      {/* Kingdom Rush GET SOCIAL Signature Row */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: 4 Chunky Rounded-Square Glossy Social Buttons */}
        <div className="md:col-span-6 flex items-center justify-center md:justify-start gap-3 sm:gap-4 flex-wrap">
          {socialButtons.map(({ id, label, href, icon: Icon, bg }) => (
            <a
              key={id}
              href={href}
              target={id === 'email' ? undefined : '_blank'}
              rel={id === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={label}
              title={label}
              className={`w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-xl bg-gradient-to-b ${bg} border-[3px] border-[#1e150e] shadow-[0_5px_0_#1e150e,inset_0_2px_0_rgba(255,255,255,0.4)] flex flex-col items-center justify-center gap-1 text-white hover:-translate-y-1 hover:brightness-105 active:translate-y-0.5 transition-all`}
            >
              <Icon className="w-6 h-6 sm:w-7 sm:h-7 drop-shadow-[0_2px_1px_rgba(0,0,0,0.35)]" />
              <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
                {label}
              </span>
            </a>
          ))}
        </div>

        {/* Right: GET SOCIAL Copy + Direct Scroll Message Toggle */}
        <div className="md:col-span-6 text-center md:text-left space-y-2.5">
          <h2 className="kr-heading text-2xl sm:text-3xl uppercase leading-none">
            GET SOCIAL
          </h2>
          <p className="text-xs sm:text-[13.5px] leading-relaxed text-[#4e3d2e]">
            Tertarik kolaborasi di Game AI, pengembangan web full-stack, atau sekadar ngobrol soal
            resep V60? Hubungi langsung lewat kanal di samping atau kirim pesan cepat!
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="kr-btn-gold rounded-lg px-4 py-2 font-display text-xs tracking-wider inline-flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              {showForm ? 'TUTUP FORM PESAN' : 'KIRIM PESAN LANGSUNG'}
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible Parchment Transmission Form */}
      {showForm && (
        <div className="mt-6 rounded-xl bg-[#ece1cb] border-2 border-[#8c6a43] shadow-[0_4px_0_#b59f7e] p-5 sm:p-6">
          {submitted ? (
            <div className="text-center py-4 space-y-2.5">
              <CheckCircle2 className="w-10 h-10 text-[#3a7d26] mx-auto" />
              <h3 className="kr-heading text-xl uppercase">PESAN SIAP DIKIRIM</h3>
              <p className="text-xs text-[#574434]">
                Aplikasi email kamu sudah dibuka menuju <strong>{socials.email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setSender('')
                  setPayload('')
                }}
                className="kr-btn-stone rounded-md px-4 py-1.5 font-display text-xs tracking-wider"
              >
                TULIS LAGI
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-sender"
                    className="block font-mono text-[10.5px] font-bold uppercase text-[#5e442c] mb-1"
                  >
                    Nama / Kontak Kamu
                  </label>
                  <input
                    id="contact-sender"
                    type="text"
                    required
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Nama atau email kamu..."
                    className="w-full rounded-md bg-[#faf5ea] border-2 border-[#b59f7e] focus:border-[#3d291a] focus:outline-none px-3 py-2 text-sm text-[#2b1c11]"
                  />
                </div>
                <div className="flex flex-col justify-end">
                  <div className="rounded-md bg-[#e2d3b5] border border-[#b59f7e] px-3 py-2 font-mono text-[11px] text-[#574434]">
                    Tujuan: <strong className="text-[#2b1c11]">{socials.email}</strong>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-payload"
                  className="block font-mono text-[10.5px] font-bold uppercase text-[#5e442c] mb-1"
                >
                  Pesan / Topik Kolaborasi
                </label>
                <textarea
                  id="contact-payload"
                  rows={3}
                  required
                  value={payload}
                  onChange={(e) => setPayload(e.target.value)}
                  placeholder="Tulis pesan proyek, riset Game AI, atau sapaan..."
                  className="w-full rounded-md bg-[#faf5ea] border-2 border-[#b59f7e] focus:border-[#3d291a] focus:outline-none px-3 py-2 text-sm text-[#2b1c11] resize-none"
                />
              </div>

              <button
                type="submit"
                className="kr-btn-dark rounded-lg px-5 py-2.5 font-display text-xs tracking-wider inline-flex items-center gap-2"
              >
                <Send className="w-3.5 h-3.5 text-[#ffe26a]" />
                KIRIM VIA EMAIL
              </button>
            </form>
          )}
        </div>
      )}
    </section>
  )
}
