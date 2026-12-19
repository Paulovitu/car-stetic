import { useState } from 'react';
import { beforeAfter } from '../../config/site';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Photo } from '../ui/Photo';

/* Procedural "dirt" overlay used only for the demo "before" layer. */
const dirt =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' seed='7'/><feColorMatrix values='0 0 0 0 .36  0 0 0 0 .27  0 0 0 0 .17  0 0 0 1.6 -.55'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <section id="results" className="py-24 sm:py-32" aria-labelledby="results-title">
      <div className="container-x">
        <SectionHeading id="results-title" eyebrow="Results" title="The difference is in the detail" text="Drag the slider to compare a neglected finish with a restored one." />

        <Reveal>
          <div className="relative mx-auto aspect-[4/3] max-w-4xl select-none overflow-hidden rounded-sm border border-white/10 sm:aspect-[16/9]">
            {/* AFTER */}
            <Photo src={beforeAfter.image.src} fallback={beforeAfter.image.fallback} alt={`After detailing: ${beforeAfter.image.alt}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />

            {/* BEFORE (demo effect: dull, dusty version of the same photo) */}
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
              <Photo
                src={beforeAfter.image.src}
                fallback={beforeAfter.image.fallback}
                alt={`Before detailing: dull, dirty finish (demo effect)`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                style={{ filter: 'saturate(0.35) contrast(0.78) brightness(0.82) sepia(0.45) blur(0.4px)' }}
              />
              <div className="absolute inset-0 mix-blend-multiply" style={{ backgroundImage: dirt, backgroundSize: '600px 400px', opacity: 0.85 }} aria-hidden="true" />
              <div className="absolute inset-0 bg-[#6b5a3f]/20 mix-blend-multiply" aria-hidden="true" />
            </div>

            <span className="absolute left-4 top-4 rounded-sm bg-ink/80 px-3 py-1.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-cream">Before</span>
            <span className="absolute right-4 top-4 rounded-sm bg-gold px-3 py-1.5 font-display text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink">After</span>

            <div className="pointer-events-none absolute inset-y-0 w-px bg-gold" style={{ left: `${pos}%` }} aria-hidden="true">
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-ink/90 text-gold shadow-lg">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 7-5 5 5 5M15 7l5 5-5 5" /></svg>
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Before and after comparison slider"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-5 text-center text-xs text-cream/40">{beforeAfter.notice}</p>
        </Reveal>
      </div>
    </section>
  );
}
