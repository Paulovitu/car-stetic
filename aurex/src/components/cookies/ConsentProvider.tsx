import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { applyConsent, readConsent, writeConsent, type ConsentState } from '../../lib/consent';

interface Ctx {
  consent: ConsentState | null;
  /** True while the first-visit banner should show */
  bannerVisible: boolean;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  save: (c: { analytics: boolean; marketing: boolean }) => void;
}

const ConsentContext = createContext<Ctx | null>(null);

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState | null>(() => readConsent());
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  // Third-party scripts load only here, and only after a stored opt-in.
  useEffect(() => {
    if (consent) applyConsent(consent);
  }, [consent]);

  const save = useCallback((c: { analytics: boolean; marketing: boolean }) => {
    setConsent(writeConsent(c));
    setPreferencesOpen(false);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      consent,
      bannerVisible: consent === null && !preferencesOpen,
      preferencesOpen,
      openPreferences: () => setPreferencesOpen(true),
      closePreferences: () => setPreferencesOpen(false),
      acceptAll: () => save({ analytics: true, marketing: true }),
      rejectNonEssential: () => save({ analytics: false, marketing: false }),
      save,
    }),
    [consent, preferencesOpen, save],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsent must be used inside <ConsentProvider>');
  return ctx;
}
