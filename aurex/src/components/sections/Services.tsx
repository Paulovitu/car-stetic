import { ArrowRight } from 'lucide-react';
import { services } from '../../config/site';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Link } from '../../lib/router';
import { Photo } from '../ui/Photo';

export function Services() {
  return (
    <section id="services" className="bg-[#0b0b0b] py-24 sm:py-32" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading id="services-title" eyebrow="Services" title="Crafted for every detail" text="Choose the care your vehicle needs, from a deep interior restoration to long-lasting paint protection." />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 110}>
              <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-graphite/40 transition-colors duration-500 hover:border-gold/50">
                <div className="overflow-hidden">
                  <Photo
                    src={s.image.src}
                    fallback={s.image.fallback}
                    sizes="(min-width: 768px) 380px, 100vw"
                    alt={s.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-bold uppercase tracking-wide">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-cream/65">{s.text}</p>
                  <Link
                    to={`/?service=${s.id}#contact`}
                    className="mt-6 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold transition-all hover:gap-3 hover:text-cream"
                  >
                    Request a Quote <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
