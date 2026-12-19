import { Cookie } from 'lucide-react';
import { useConsent } from './ConsentProvider';
import { Link } from '../../lib/router';

const btn =
  'flex-1 rounded-sm border px-4 py-3 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-colors sm:flex-none';

export function CookieBanner() {
  const { bannerVisible, acceptAll, rejectNonEssential, openPreferences } = useConsent();
  if (!bannerVisible) return null;

  return (
    <section
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-sm border border-white/10 bg-graphite/95 p-5 shadow-2xl backdrop-blur-md sm:bottom-5"
    >
      <div className="flex gap-4">
        <Cookie className="mt-0.5 hidden shrink-0 text-gold sm:block" size={22} aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-display text-sm font-semibold text-cream">Your privacy choices</p>
          <p className="mt-1.5 text-[0.82rem] leading-relaxed text-cream/65">
            We use necessary cookies to make this site work. With your permission we may also use analytics and marketing
            cookies. You can change your choice at any time. See our{' '}
            <Link to="/cookie-policy" className="text-gold underline underline-offset-2">Cookie Policy</Link>.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button type="button" onClick={acceptAll} className={`${btn} border-gold bg-gold text-ink hover:bg-cream`}>
              Accept All
            </button>
            <button type="button" onClick={rejectNonEssential} className={`${btn} border-gold bg-transparent text-gold hover:bg-gold hover:text-ink`}>
              Reject Non-Essential
            </button>
            <button type="button" onClick={openPreferences} className={`${btn} border-white/25 text-cream hover:border-gold hover:text-gold`}>
              Customize Preferences
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
