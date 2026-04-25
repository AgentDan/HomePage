import React from 'react'
import { Scroll } from '@react-three/drei'

const TwoSceneUI = () => {
  const sections = [
    {
      step: '01',
      title: 'Concept Frame',
      text: 'Initial composition and yacht proportion blockout on warm drawing paper.',
      align: 'left',
    },
    {
      step: '02',
      title: 'Hull Composition',
      text: 'Main hull lines read like pencil contours, with calm technical spacing.',
      align: 'right',
    },
    {
      step: '03',
      title: 'Section Study',
      text: 'Cross-section sweep reveals structural rhythm and key volume transitions.',
      align: 'left',
    },
    {
      step: '04',
      title: 'Material Notes',
      text: 'Layered tones separate chrome, deck, and soft elements without harsh contrast.',
      align: 'right',
    },
    {
      step: '05',
      title: 'Final Review',
      text: 'Complete drawing board scene with refined lighting and editorial presentation.',
      align: 'left',
    },
  ]

  return (
    <Scroll html>
      <div className="pointer-events-none relative w-screen font-sans text-[#4b463e]">
        <div className="sticky top-0 z-20 h-screen w-screen bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.45),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(148,130,103,0.18),transparent_56%)]">
          <header className="absolute left-6 top-6 max-w-[830px] md:left-10 md:top-9">
            <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#6e675c] md:text-xs">
              Vicenzo Concept Series
            </div>
            <h1 className="text-[clamp(32px,6.3vw,84px)] font-extrabold uppercase leading-[0.95] tracking-[0.03em] text-[#3f3b35] [text-shadow:0_2px_0_rgba(255,255,255,0.35)]">
              Yacht Two / Drawing Preview
            </h1>
            <p className="mt-4 max-w-[720px] pr-4 text-[clamp(13px,1.35vw,18px)] leading-relaxed text-[#655f56] md:mt-5">
              Technical sketch presentation with layered reveal, section pass, and calm paper tone.
            </p>
          </header>

          <div className="absolute inset-0" aria-hidden>
            <span className="absolute left-[9%] top-[22%] h-px w-[42%] bg-[#b2a795]/65" />
            <span className="absolute right-[12%] top-[17%] h-[46%] w-px bg-[#b2a795]/55" />
            <span className="absolute left-[20%] bottom-[24%] h-px w-[18%] bg-[#b2a795]/65" />
          </div>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-[#a79a87]/75 bg-[#efe4d3]/85 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-[#5c554b] md:bottom-8 md:px-5">
            Scroll to review drawing
          </div>
        </div>

        {sections.map((section) => (
          <section
            key={section.step}
            className={`relative flex h-screen w-screen items-end px-6 pb-24 md:px-10 md:pb-28 ${
              section.align === 'right' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[340px] border border-[#a89e90]/70 bg-[#f6eee0]/70 p-4 backdrop-blur-[1px] md:p-5 ${
                section.align === 'right' ? 'text-right' : 'text-left'
              }`}
            >
              <div className="text-[11px] font-semibold tracking-[0.2em] text-[#7b7468]">{section.step}</div>
              <h2 className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#575147] md:text-base">
                {section.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#6b645a] md:text-sm">{section.text}</p>
            </div>
          </section>
        ))}
      </div>
    </Scroll>
  )
}

export default TwoSceneUI
