import { ChevronDown, Gem, ShieldCheck, Sparkles } from 'lucide-react';
import { brand, images, trustIndicators } from '../../config/site';
import { ButtonLink } from '../ui/Button';
import { Photo } from '../ui/Photo';

const icons = { sparkles: Sparkles, shield: ShieldCheck, gem: Gem };

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92svh] sm:min-h-[100svh] items-center overflow-hidden" aria-label="Introduction">
      <Photo
        src={images.hero.src}
        fallback={images.hero.fallback}
        sizes="100vw"
        alt={images.hero.alt}
        className="hero-zoom absolute inset-0 h-full w-full object-cover object-[65%_center]"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/5 sm:via-ink/60" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_62%,rgb(var(--c-gold)/0.20),transparent_58%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" aria-hidden="true" />

      <div className="container-x relative z-10 pb-28 pt-32">
        <p className="eyebrow">{brand.positioning}</p>
        <h1 className="mt-6 max-w-3xl text-5xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Your Car.
          <br />
          <span className="text-gold">Redefined.</span>
        </h1>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">{brand.description}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink to="/#contact" size="lg">Get a Free Quote</ButtonLink>
          <ButtonLink to="/#services" size="lg" variant="outline">Explore Services</ButtonLink>
        </div>

        <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
          {trustIndicators.map((t) => {
            const Icon = icons[t.icon];
            return (
              <li key={t.label} className="flex items-center gap-3 font-display text-[0.7rem] font-medium uppercase tracking-[0.2em] text-cream/75">
                <Icon size={18} className="text-gold" aria-hidden="true" />
                {t.label}
              </li>
            );
          })}
        </ul>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-gold/70 transition-colors hover:text-gold sm:block">
        <ChevronDown size={28} className="animate-bounce" />
      </a>
    </section>
  );
}
