import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav } from '../../config/site';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { Link } from '../../lib/router';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'border-b border-white/5 bg-ink/90 py-3 backdrop-blur-md' : 'bg-gradient-to-b from-ink/80 to-transparent py-5'
      }`}
    >
      <div className="container-x flex items-center justify-between">
        <Link to="/#home" aria-label="AUREX Auto Detailing — home" className="rounded-sm">
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  to={`/${n.href}`}
                  className="font-display text-[0.7rem] font-medium uppercase tracking-[0.2em] text-cream/75 transition-colors hover:text-gold"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink to="/#contact" className="hidden sm:inline-flex">
            Get a Quote
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="container-x mt-4 h-[calc(100dvh-5rem)] overflow-y-auto pb-10 lg:hidden"
      >
        <ul className="flex flex-col">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-white/10">
              <Link
                to={`/${n.href}`}
                onClick={() => setOpen(false)}
                className="block py-5 font-display text-lg font-semibold uppercase tracking-[0.2em] text-cream hover:text-gold"
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink to="/#contact" size="lg" className="mt-8 w-full" >
          Get a Quote
        </ButtonLink>
      </div>
    </header>
  );
}
