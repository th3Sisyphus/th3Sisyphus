import React from 'react'
import { Shield, Compass } from 'lucide-react'
import { questsData } from '../data/portfolioData'

export default function QuestsSection() {
  return (
    <section id="quests" className="relative py-8 sm:py-10 px-5 sm:px-10">
      <div className="text-center mb-6">
        <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#8c4a19] inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" />
          GUILD CHRONICLES &amp; EXPERIENCE
        </span>
        <h2 className="mt-1 kr-heading text-2xl sm:text-3xl uppercase">
          QUEST LOGS
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {questsData.map((quest) => (
          <article
            key={quest.id}
            className="rounded-lg bg-[#ede2cc] border-2 border-[#9e8666] shadow-[0_3px_0_#b59f7e] p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                <span className="px-2 py-0.5 rounded bg-[#3d291a] text-[#ffe26a] font-bold uppercase inline-flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  {quest.type}
                </span>
                <span className="font-bold text-[#7d532d]">{quest.period}</span>
              </div>

              <h3 className="mt-2 font-display text-lg text-[#2b1c11] leading-snug">
                {quest.title}
              </h3>
              <p className="font-mono text-[11px] font-bold text-[#8c4a19]">
                {quest.organization}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#4e3d2e]">
                {quest.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {quest.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded bg-[#e2d3b5] border border-[#b59f7e] font-mono text-[10px] font-bold text-[#3d291a]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
