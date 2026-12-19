import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { contact, packages, services, vehicleServiceOptions } from '../../config/site';
import { emptyForm, validate, type FormErrors, type QuoteForm } from '../../lib/validation';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { Link } from '../../lib/router';

type Status = 'idle' | 'loading' | 'success' | 'error';

const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();
const TURNSTILE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim();
const MIN_FILL_MS = 3000;

const idToLabel: Record<string, string> = {
  ...Object.fromEntries(services.map((s) => [s.id, s.title])),
  ...Object.fromEntries(packages.map((p) => [p.id, p.name])),
};

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

function Field({ id, label, error, children, required = true }: { id: string; label: string; error?: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-display text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cream/80">
        {label} {required && <span className="text-gold" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
          <AlertCircle size={13} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const [form, setForm] = useState<QuoteForm>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [token, setToken] = useState('');
  const openedAt = useRef(Date.now());
  const tsRef = useRef<HTMLDivElement>(null);
  const tsId = useRef<string | undefined>(undefined);

  // Pre-select service from ?service=<id> (set by Services / Packages buttons).
  useEffect(() => {
    const apply = () => {
      const id = new URLSearchParams(window.location.search).get('service');
      const label = id ? idToLabel[id] : undefined;
      if (label) setForm((f) => ({ ...f, service: label }));
    };
    apply();
    window.addEventListener('aurex:navigate', apply);
    return () => window.removeEventListener('aurex:navigate', apply);
  }, []);

  // Optional Cloudflare Turnstile (bot protection; treated as strictly necessary/security).
  useEffect(() => {
    if (!TURNSTILE_KEY || !tsRef.current) return;
    const mount = () => {
      if (!window.turnstile || !tsRef.current || tsId.current) return;
      tsId.current = window.turnstile.render(tsRef.current, {
        sitekey: TURNSTILE_KEY,
        theme: 'dark',
        callback: (t: string) => setToken(t),
        'expired-callback': () => setToken(''),
      });
    };
    if (window.turnstile) return mount();
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = mount;
    document.head.appendChild(s);
  }, []);

  const set = (k: keyof QuoteForm) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const blur = (k: keyof QuoteForm) => () => {
    const e = validate(form)[k];
    setErrors((er) => ({ ...er, [k]: e }));
  };

  const aria = (k: keyof QuoteForm) => ({
    'aria-invalid': errors[k] ? (true as const) : undefined,
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
  });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'loading') return;
    setServerError('');

    const found = validate(form);
    setErrors(found);
    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      document.getElementById(firstKey)?.focus();
      return;
    }

    // Anti-bot: honeypot + minimum fill time.
    if (form.website || Date.now() - openedAt.current < MIN_FILL_MS) {
      setStatus('error');
      setServerError('We could not send your request. Please wait a moment and try again.');
      return;
    }
    if (TURNSTILE_KEY && !token) {
      setStatus('error');
      setServerError('Please complete the security check before sending.');
      return;
    }
    // No real endpoint → never pretend the message was sent.
    if (!ENDPOINT) {
      setStatus('error');
      setServerError(`This form is not connected yet, so your request was not sent. Please contact us at ${contact.email} or ${contact.phone}.`);
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          vehicle: form.vehicle.trim(),
          service: form.service,
          message: form.message.trim(),
          'cf-turnstile-response': token || undefined,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      setForm(emptyForm);
      openedAt.current = Date.now();
    } catch {
      setStatus('error');
      setServerError('Something went wrong while sending your request. Please try again or contact us directly.');
      if (tsId.current) window.turnstile?.reset(tsId.current);
      setToken('');
    }
  }

  return (
    <section id="contact" className="bg-[#0b0b0b] py-24 sm:py-32" aria-labelledby="contact-title">
      <div className="container-x grid gap-14 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <SectionHeading id="contact-title" eyebrow="Contact" title="Request your free quote" text="Tell us about your vehicle and what you need. We will get back to you with a tailored quote." align="left" />
          <Reveal delay={100}>
            <ul className="space-y-5 text-sm text-cream/70">
              <li className="flex gap-4"><Phone size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /><a href={contact.phoneHref} className="hover:text-gold">{contact.phone}</a></li>
              <li className="flex gap-4"><Mail size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /><a href={`mailto:${contact.email}`} className="hover:text-gold">{contact.email}</a></li>
              <li className="flex gap-4"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /><span>{contact.address}</span></li>
              <li className="flex gap-4"><Clock size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" /><span>{contact.hours}</span></li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-3" delay={120}>
          {status === 'success' ? (
            <div role="status" className="rounded-sm border border-gold/50 bg-graphite/50 p-10 text-center">
              <CheckCircle2 size={44} className="mx-auto text-gold" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-bold uppercase tracking-wide">Request received</h3>
              <p className="mt-3 text-sm text-cream/65">Thank you. We will review your details and contact you soon.</p>
              <Button variant="outline" className="mt-7" onClick={() => setStatus('idle')}>Send another request</Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="rounded-sm border border-white/10 bg-graphite/40 p-6 sm:p-9" aria-describedby={serverError ? 'form-error' : undefined}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full Name" error={errors.fullName}>
                  <input id="fullName" name="fullName" autoComplete="name" className="field" value={form.fullName} onChange={set('fullName')} onBlur={blur('fullName')} maxLength={100} {...aria('fullName')} />
                </Field>
                <Field id="email" label="Email Address" error={errors.email}>
                  <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className="field" value={form.email} onChange={set('email')} onBlur={blur('email')} maxLength={254} {...aria('email')} />
                </Field>
                <Field id="phone" label="Phone Number" error={errors.phone}>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" value={form.phone} onChange={set('phone')} onBlur={blur('phone')} maxLength={25} {...aria('phone')} />
                </Field>
                <Field id="vehicle" label="Vehicle Make and Model" error={errors.vehicle}>
                  <input id="vehicle" name="vehicle" className="field" placeholder="e.g. Make, Model, Year" value={form.vehicle} onChange={set('vehicle')} onBlur={blur('vehicle')} maxLength={100} {...aria('vehicle')} />
                </Field>
              </div>
              <div className="mt-5">
                <Field id="service" label="Service Interested In" error={errors.service}>
                  <select id="service" name="service" className="field" value={form.service} onChange={set('service')} onBlur={blur('service')} {...aria('service')}>
                    <option value="">Select a service…</option>
                    {vehicleServiceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </Field>
              </div>
              <div className="mt-5">
                <Field id="message" label="Additional Information" required={false} error={errors.message}>
                  <textarea id="message" name="message" rows={4} className="field resize-y" value={form.message} onChange={set('message')} onBlur={blur('message')} maxLength={1500} {...aria('message')} />
                </Field>
              </div>

              {/* Honeypot — hidden from people and assistive tech */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} />
              </div>

              {TURNSTILE_KEY && <div ref={tsRef} className="mt-5" />}

              {status === 'error' && serverError && (
                <p id="form-error" role="alert" className="mt-5 flex gap-2 rounded-sm border border-red-400/40 bg-red-400/10 p-3 text-sm text-red-200">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {serverError}
                </p>
              )}

              <Button type="submit" size="lg" className="mt-7 w-full" disabled={status === 'loading'}>
                {status === 'loading' ? (<><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</>) : 'Send Quote Request'}
              </Button>
              <p className="mt-4 text-[0.72rem] leading-relaxed text-cream/45">
                By submitting, you agree that we may use your details to respond to your request. See our{' '}
                <Link to="/privacy-policy" className="text-gold underline underline-offset-2">Privacy Policy</Link>.
              </p>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
