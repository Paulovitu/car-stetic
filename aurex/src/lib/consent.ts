import { legal } from '../config/site';

export interface ConsentState {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  /** Policy version the user consented to */
  version: string;
  /** ISO timestamp of the decision */
  timestamp: string;
}

export const CONSENT_KEY = 'aurex_cookie_consent';

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConsentState;
    // Policy changed since the decision → ask again.
    if (parsed.version !== legal.policyVersion) return null;
    return {
      necessary: true,
      analytics: parsed.analytics === true,
      marketing: parsed.marketing === true,
      version: parsed.version,
      timestamp: parsed.timestamp,
    };
  } catch {
    return null;
  }
}

export function writeConsent(choice: { analytics: boolean; marketing: boolean }): ConsentState {
  const state: ConsentState = {
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    version: legal.policyVersion,
    timestamp: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(state));
  } catch {
    /* storage blocked: choice applies for this session only */
  }
  return state;
}

/** Global Privacy Control signal (browser-level opt-out preference). */
export function gpcEnabled(): boolean {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

const ANALYTICS_COOKIES = [/^_ga/, /^_gid/, /^_gat/];
const MARKETING_COOKIES = [/^_fbp/, /^_fbc/, /^fr$/];

function expire(name: string) {
  const host = location.hostname;
  const parts = host.split('.');
  const domains = [host, '.' + host, parts.length > 2 ? '.' + parts.slice(-2).join('.') : host];
  for (const d of domains) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
  }
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

/** Best-effort removal of cookies when consent is withdrawn. */
export function purgeCookies(kind: 'analytics' | 'marketing') {
  const patterns = kind === 'analytics' ? ANALYTICS_COOKIES : MARKETING_COOKIES;
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (patterns.some((p) => p.test(name))) expire(name);
  });
}

function inject(id: string, src: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement('script');
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/**
 * Loads third-party trackers ONLY when the matching consent is true AND an ID is configured.
 * Nothing here runs before consent.
 */
export function applyConsent(state: ConsentState) {
  const gaId = import.meta.env.VITE_GA_ID as string | undefined;
  const pixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

  if (state.analytics && gaId) {
    const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', gaId, { anonymize_ip: true });
    inject('aurex-ga', `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  } else if (!state.analytics) {
    purgeCookies('analytics');
  }

  if (state.marketing && pixelId) {
    const w = window as unknown as { fbq?: ((...a: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean } };
    if (!w.fbq) {
      const fbq = function (...args: unknown[]) {
        (fbq.queue = fbq.queue || []).push(args);
      } as ((...a: unknown[]) => void) & { queue?: unknown[]; loaded?: boolean };
      fbq.loaded = true;
      w.fbq = fbq;
    }
    inject('aurex-fbpixel', 'https://connect.facebook.net/en_US/fbevents.js');
    w.fbq('init', pixelId);
    w.fbq('track', 'PageView');
  } else if (!state.marketing) {
    purgeCookies('marketing');
  }
}
