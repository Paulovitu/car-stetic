import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from '../../lib/router';

interface Common {
  variant?: 'gold' | 'outline' | 'ghost';
  size?: 'md' | 'lg';
  children: ReactNode;
  className?: string;
}

const base =
  'inline-flex items-center justify-center gap-2 font-display font-semibold uppercase tracking-[0.16em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60';
const variants = {
  gold: 'bg-gold text-ink hover:bg-cream hover:shadow-[0_0_30px_-8px_rgb(var(--c-gold)/0.7)]',
  outline: 'border border-cream/30 text-cream hover:border-gold hover:text-gold',
  ghost: 'text-gold hover:text-cream',
};
const sizes = { md: 'px-5 py-3 text-xs', lg: 'px-7 py-4 text-xs sm:text-[0.8rem]' };

function cls({ variant = 'gold', size = 'md', className = '' }: Common) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function ButtonLink({ to, ...p }: Common & { to: string }) {
  return (
    <Link to={to} className={cls(p)}>
      {p.children}
    </Link>
  );
}

export function Button({ variant, size, className, children, ...rest }: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button {...rest} className={cls({ variant, size, className, children })}>
      {children}
    </button>
  );
}
