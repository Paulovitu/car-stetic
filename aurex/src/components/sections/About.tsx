import { images } from '../../config/site';
import { Reveal } from '../ui/Reveal';
import { Photo } from '../ui/Photo';

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative">
            <Photo
              src={images.about.src}
              fallback={images.about.fallback}
              sizes="(min-width: 1024px) 560px, 100vw"
              alt={images.about.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full rounded-sm object-cover"
            />
            <div className="pointer-events-none absolute -bottom-4 -right-4 hidden h-2/3 w-2/3 border border-gold/40 sm:block" aria-hidden="true" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">About AUREX</p>
          <div className="gold-rule my-5" />
          <h2 id="about-title" className="text-3xl font-bold uppercase leading-tight tracking-wide sm:text-4xl">
            More than a clean car. A complete experience.
          </h2>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-cream/70">
            <p>
              At AUREX, every vehicle is treated with care, patience and respect. Our approach is built around meticulous
              finishing and attention to the details that most people overlook.
            </p>
            <p>
              From the first inspection to the final wipe, we focus on quality of workmanship, clear communication and
              results you can see and feel every time you step into your car.
            </p>
          </div>
          <ul className="mt-9 grid gap-4 sm:grid-cols-3">
            {['Careful process', 'Quality finishing', 'Detail-first mindset'].map((t) => (
              <li key={t} className="border-l-2 border-gold pl-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-cream">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
