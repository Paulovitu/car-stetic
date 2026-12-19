import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { gallery, galleryNotice } from '../../config/site';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Photo } from '../ui/Photo';

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setActive((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Tab') {
        e.preventDefault(); // keep focus inside the lightbox controls
        const f = Array.from(document.querySelectorAll<HTMLElement>('[data-lb] button'));
        const idx = f.indexOf(document.activeElement as HTMLElement);
        f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, step]);

  const current = active !== null ? gallery[active] : null;

  return (
    <section id="gallery" className="bg-[#0b0b0b] py-24 sm:py-32" aria-labelledby="gallery-title">
      <div className="container-x">
        <SectionHeading id="gallery-title" eyebrow="Gallery" title="Detail, up close" text="Vehicles, finishing details, interiors, polishing and paint protection." />

        <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <Reveal key={g.id} delay={(i % 4) * 80} className={`${g.span}`}>
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setActive(i);
                }}
                aria-label={`Enlarge image: ${g.image.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-sm"
              >
                <Photo src={g.image.src} fallback={g.image.fallback} sizes="(min-width: 768px) 50vw, 100vw" alt={g.image.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute bottom-3 left-4 font-display text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-cream">{g.category}</span>
                <Maximize2 size={16} className="absolute right-3 top-3 text-gold opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </button>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-cream/40">{galleryNotice}</p>
      </div>

      {current && (
        <div
          data-lb
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4"
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <button ref={closeRef} type="button" onClick={close} aria-label="Close image viewer" className="absolute right-4 top-4 rounded-sm p-2 text-cream hover:text-gold">
            <X size={26} />
          </button>
          <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-2 rounded-sm p-3 text-cream hover:text-gold sm:left-6">
            <ChevronLeft size={32} />
          </button>
          <figure className="max-h-full max-w-5xl">
            <Photo src={current.image.src} fallback={current.image.fallback} sizes="92vw" widths={[800, 1200, 1600, 2200]} alt={current.image.alt} className="max-h-[78vh] w-auto rounded-sm object-contain" />
            <figcaption className="mt-3 text-center text-xs text-cream/60">
              {current.category} · {active! + 1} / {gallery.length}
            </figcaption>
          </figure>
          <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-2 rounded-sm p-3 text-cream hover:text-gold sm:right-6">
            <ChevronRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
}
