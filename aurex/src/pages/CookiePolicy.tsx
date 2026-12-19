import { legal } from '../config/site';
import { LegalLayout, LSection, UL } from './LegalLayout';
import { Link } from '../lib/router';
import { useConsent } from '../components/cookies/ConsentProvider';

const rows = [
  { name: 'aurex_cookie_consent', cat: 'Necessary', purpose: 'Stores your cookie choices, the policy version and the date of your choice.', dur: 'Local storage; kept until you clear it or the policy version changes', who: 'First party' },
  { name: 'Security check (optional)', cat: 'Necessary', purpose: 'Bot protection on the quote form, only if Cloudflare Turnstile is enabled.', dur: 'Session or as set by the provider', who: 'Cloudflare' },
  { name: '_ga, _ga_*, _gid', cat: 'Analytics', purpose: 'Distinguish visitors and measure site usage. Loaded only after you allow Analytics, and only if enabled.', dur: 'Typically up to 2 years (_ga) / 24 hours (_gid)', who: 'Google' },
  { name: '_fbp', cat: 'Marketing', purpose: 'Advertising measurement and attribution. Loaded only after you allow Marketing, and only if enabled.', dur: 'Typically up to 90 days', who: 'Meta' },
];

export default function CookiePolicy() {
  const { openPreferences } = useConsent();
  return (
    <LegalLayout title="Cookie Policy">
      <LSection title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a website. We also use similar technologies such as local storage. They help sites work,
          remember choices and, with your consent, measure usage or advertising.
        </p>
      </LSection>

      <LSection title="2. Categories we use">
        <UL
          items={[
            <><strong className="text-cream">Necessary:</strong> required for security and to remember your consent choice. Always active.</>,
            <><strong className="text-cream">Analytics:</strong> help us understand how the site is used. Off until you allow them.</>,
            <><strong className="text-cream">Marketing (advertising):</strong> used to measure and personalize advertising. Off until you allow them.</>,
          ]}
        />
        <p>Analytics and marketing scripts are not loaded before you opt in. The table below lists what can be set; [owner: keep only what you actually enable].</p>
      </LSection>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="sr-only">Cookies and similar technologies</caption>
          <thead>
            <tr className="border-b border-gold/40 font-display text-[0.68rem] uppercase tracking-[0.18em] text-gold">
              {['Name', 'Category', 'Purpose', 'Storage period', 'Provider'].map((h) => <th key={h} scope="col" className="py-3 pr-4">{h}</th>)}
            </tr>
          </thead>
          <tbody className="align-top text-cream/70">
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-white/10">
                <th scope="row" className="py-3 pr-4 font-medium text-cream">{r.name}</th>
                <td className="py-3 pr-4">{r.cat}</td>
                <td className="py-3 pr-4">{r.purpose}</td>
                <td className="py-3 pr-4">{r.dur}</td>
                <td className="py-3">{r.who}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <LSection title="3. Managing your preferences">
        <p>
          You can accept, reject or customize optional cookies at any time:{' '}
          <button type="button" onClick={openPreferences} className="text-gold underline underline-offset-2">Open Cookie Settings</button>
          {' '}(also available in the website footer). Withdrawing consent stops optional scripts from loading and we remove the cookies we can. You can also delete cookies in your browser settings.
        </p>
        <p>We treat a Global Privacy Control (GPC) signal from your browser as a request to opt out of marketing cookies.</p>
      </LSection>

      <LSection title="4. Consent records">
        <p>We store your choice, the policy version ({legal.policyVersion}) and the date in your browser. If we change the policy materially, we will ask again.</p>
      </LSection>

      <LSection title="5. More information">
        <p>See our <Link to="/privacy-policy" className="text-gold underline">Privacy Policy</Link> or contact <a className="text-gold underline" href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>.</p>
      </LSection>
    </LegalLayout>
  );
}
