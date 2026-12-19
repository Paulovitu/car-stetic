import { Mail, MapPin, Phone } from 'lucide-react';
import { brand, contact, nav, socials } from '../../config/site';
import { Logo } from '../ui/Logo';
import { SocialIcon } from '../ui/SocialIcon';
import { Link } from '../../lib/router';
import { useConsent } from '../cookies/ConsentProvider';

export function Footer() {
  const { openPreferences } = useConsent();
  const activeSocials = socials.filter((s) => s.url);

  return (
    <footer className="border-t border-white/10 bg-[#0b0b0b]">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/60">{brand.description}</p>
          <p className="mt-6 font-display text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-gold">{brand.slogan}</p>
          {activeSocials.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {activeSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.label} (opens in a new tab)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    <SocialIcon name={s.label} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cream">Navigate</h2>
          <ul className="space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link to={`/${n.href}`} className="text-cream/60 transition-colors hover:text-gold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="mb-5 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cream">Contact</h2>
          <ul className="space-y-3 text-sm text-cream/60">
            <li className="flex gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold" /><a href={contact.phoneHref} className="hover:text-gold">{contact.phone}</a></li>
            <li className="flex gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-gold" /><a href={`mailto:${contact.email}`} className="hover:text-gold">{contact.email}</a></li>
            <li className="flex gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /><span>{contact.address}</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 text-xs text-cream/45 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} {brand.fullName}. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li><Link to="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service" className="hover:text-gold">Terms of Service</Link></li>
            <li><Link to="/cookie-policy" className="hover:text-gold">Cookie Policy</Link></li>
            <li>
              <button type="button" onClick={openPreferences} className="hover:text-gold">
                Cookie Settings
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
