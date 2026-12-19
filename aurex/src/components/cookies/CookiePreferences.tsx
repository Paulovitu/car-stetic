import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useConsent } from './ConsentProvider';
import { gpcEnabled } from '../../lib/consent';

function Toggle({ checked, onChange, id, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; id: string; disabled?: boolean; label: string }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${
        checked ? 'border-gold bg-gold' : 'border-white/25 bg-ink'
      } ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
    >
      <span className={`absolute top-0.5 h-4 w-4 rounded-full transition-all ${checked ? 'left-6 bg-ink' : 'left-1 bg-cream/70'}`} />
    </button>
  );
}

export function CookiePreferences() {
  const { preferencesOpen, closePreferences, consent, save, acceptAll, rejectNonEssential } = useConsent();
  // Optional categories are OFF unless the user previously opted in (never pre-checked).
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preferencesOpen) return;
    setAnalytics(consent?.analytics ?? false);
    setMarketing(consent?.marketing ?? false);
    const prev = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreferences();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const f = dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus?.();
    };
  }, [preferencesOpen, consent, closePreferences]);

  if (!preferencesOpen) return null;

  const row = 'flex items-start justify-between gap-5 border-t border-white/10 py-5';
  const btn = 'rounded-sm border px-4 py-3 font-display text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-colors';

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-3 sm:items-center" onMouseDown={(e) => e.target === e.currentTarget && closePreferences()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-pref-title"
        tabIndex={-1}
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-sm border border-white/10 bg-graphite p-6 shadow-2xl outline-none sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="cookie-pref-title" className="text-lg font-bold uppercase tracking-wide">Cookie Preferences</h2>
            <p className="mt-2 text-sm leading-relaxed text-cream/60">
              Choose which cookies you allow. You can change this at any time from “Cookie Settings” in the footer.
            </p>
          </div>
          <button type="button" onClick={closePreferences} aria-label="Close preferences" className="rounded-sm p-1.5 text-cream/70 hover:text-gold">
            <X size={20} />
          </button>
        </div>

        {gpcEnabled() && (
          <p className="mt-4 rounded-sm border border-gold/30 bg-gold/10 p-3 text-xs leading-relaxed text-cream/80">
            Your browser is sending a Global Privacy Control signal. We treat it as a request to opt out of marketing cookies.
          </p>
        )}

        <div className="mt-6">
          <div className={row}>
            <div>
              <label htmlFor="c-nec" className="font-display text-sm font-semibold text-cream">Necessary Cookies</label>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-cream/60">Required for security, navigation and to remember your cookie choice. Always active.</p>
            </div>
            <Toggle id="c-nec" checked disabled label="Necessary cookies (always on)" />
          </div>
          <div className={row}>
            <div>
              <label htmlFor="c-ana" className="font-display text-sm font-semibold text-cream">Analytics Cookies</label>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-cream/60">Help us understand how visitors use the site so we can improve it. Off unless you allow them.</p>
            </div>
            <Toggle id="c-ana" checked={analytics} onChange={setAnalytics} label="Analytics cookies" />
          </div>
          <div className={`${row} border-b`}>
            <div>
              <label htmlFor="c-mkt" className="font-display text-sm font-semibold text-cream">Marketing Cookies</label>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-cream/60">Used to measure and personalize advertising. Off unless you allow them.</p>
            </div>
            <Toggle id="c-mkt" checked={marketing && !gpcEnabled()} onChange={setMarketing} label="Marketing cookies" disabled={gpcEnabled()} />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <button type="button" onClick={() => save({ analytics, marketing: marketing && !gpcEnabled() })} className={`${btn} border-gold bg-gold text-ink hover:bg-cream sm:flex-1`}>
            Save Preferences
          </button>
          <button type="button" onClick={rejectNonEssential} className={`${btn} border-gold text-gold hover:bg-gold hover:text-ink sm:flex-1`}>
            Reject Non-Essential
          </button>
          <button type="button" onClick={acceptAll} className={`${btn} border-white/25 text-cream hover:border-gold hover:text-gold sm:flex-1`}>
            Accept All
          </button>
        </div>

        {consent && (
          <p className="mt-5 text-[0.7rem] text-cream/40">
            Last saved: {new Date(consent.timestamp).toLocaleString('en-US')} · Policy version {consent.version}
          </p>
        )}
      </div>
    </div>
  );
}
