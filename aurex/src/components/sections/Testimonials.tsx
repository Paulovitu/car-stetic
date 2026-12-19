import { MessageSquareQuote, Star } from 'lucide-react';
import { testimonials } from '../../config/site';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

export function Testimonials() {
  return (
    <section id="reviews" className="py-24 sm:py-32" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeading id="reviews-title" eyebrow="Testimonials" title="Client reviews" />

        {testimonials.length === 0 ? (
          <Reveal>
            <div className="mx-auto max-w-2xl rounded-sm border border-dashed border-gold/40 bg-graphite/30 p-10 text-center">
              <MessageSquareQuote className="mx-auto text-gold" size={34} aria-hidden="true" />
              <p className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.2em] text-cream">Reviews coming soon</p>
              <p className="mt-3 text-sm leading-relaxed text-cream/60">
                This section is ready to display real client reviews. Add verified testimonials (with the client’s permission) in the site configuration file.
              </p>
              <div className="mt-6 flex justify-center gap-1 text-gold/30" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} />)}
              </div>
              <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-cream/35">Demonstration placeholder — no reviews shown</p>
            </div>
          </Reveal>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.author + i} delay={i * 100}>
                <figure className="h-full rounded-sm border border-white/10 bg-graphite/40 p-7">
                  <blockquote className="text-sm leading-relaxed text-cream/75">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    {t.author}
                    {t.vehicle && <span className="block pt-1 font-sans text-[0.7rem] normal-case tracking-normal text-cream/50">{t.vehicle}</span>}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
