import { brand } from '../../config/site';

export function LogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" stroke="rgb(var(--c-gold))" strokeWidth="3.5" strokeLinejoin="round">
      <path d="M32 8 L52 56 H43 L32 30 L21 56 H12 Z" />
      <path d="M23.5 44 H40.5" strokeWidth="3" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <LogoMark />
      <span className="leading-none">
        <span className="block font-display text-xl font-bold tracking-[0.3em] text-cream">{brand.name}</span>
        {!compact && (
          <span className="mt-1 block font-display text-[0.55rem] font-medium uppercase tracking-[0.42em] text-gold">
            Auto Detailing
          </span>
        )}
      </span>
    </span>
  );
}
