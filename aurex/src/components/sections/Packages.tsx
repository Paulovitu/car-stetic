import { Check } from 'lucide-react';
import { packages } from '../../config/site';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { ButtonLink } from '../ui/Button';

export function Packages() {
  return (
    <section id="packages" className="py-24 sm:py-32" aria-labelledby="packages-title">
      <div className="container-x">
        <SectionHeading id="packages-title" eyebrow="Packages" title="Find your level of care" text="Every vehicle is different. Request a quote and we will tailor the right package to your car." />
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i * 110} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-sm border p-8 sm:p-9 ${
                  p.featured ? 'border-gold bg-graphite/70 shadow-[0_0_60px_-30px_rgb(var(--c-gold)/0.6)]' : 'border-white/10 bg-graphite/30'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 bg-gold px-3 py-1 font-display text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink">
                    Most requested
                  </span>
                )}
                <h3 className="text-xl font-bold uppercase tracking-wide">{p.name}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-cream/70">{p.tagline}</p>
                <p className="mt-7 font-display text-2xl font-bold uppercase tracking-[0.12em] text-gold">{p.price}</p>
                <p className="mt-1 text-xs text-cream/50">Tailored to your vehicle</p>
                <div className="my-6 h-px bg-white/10" />
                <p className="mb-4 font-display text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-cream/50">What’s included</p>
                <ul className="flex-1 space-y-4">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[0.95rem] leading-snug text-cream/85">
                      <Check size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink to={`/?service=${p.id}#contact`} variant={p.featured ? 'gold' : 'outline'} className="mt-9 w-full">
                  Request a Quote
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-cream/40">
          Package contents are examples and can be edited in the site configuration. Final scope and pricing are provided in your quote.
        </p>
      </div>
    </section>
  );
}
