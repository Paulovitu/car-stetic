import { useEffect, type ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import { legal } from '../config/site';

export function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  useEffect(() => {
    const prev = document.title;
    document.title = `${title} | AUREX Auto Detailing`;
    return () => {
      document.title = prev;
    };
  }, [title]);

  return (
    <main className="pb-24 pt-32 sm:pt-40">
      <article className="container-x max-w-3xl">
        <p className="eyebrow">Legal</p>
        <h1 className="mt-4 text-3xl font-bold uppercase tracking-wide sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-cream/50">Last updated: {legal.lastUpdated} · Version {legal.policyVersion}</p>

        <aside role="note" className="mt-8 flex gap-3 rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm leading-relaxed text-cream/85">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
          <p>
            <strong className="text-cream">Template for review.</strong> This document is an editable starting point, not legal advice, and does not
            guarantee legal compliance. Complete every <mark className="bg-transparent text-gold">[bracketed placeholder]</mark> and have it reviewed by a
            qualified attorney before commercial use.
          </p>
        </aside>

        <div className="mt-10 space-y-10">{children}</div>
      </article>
    </main>
  );
}

export function LSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-lg font-bold uppercase tracking-wide text-gold">{title}</h2>
      <div className="space-y-4 text-[0.95rem] leading-relaxed text-cream/70">{children}</div>
    </section>
  );
}

export function UL({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-gold">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}
