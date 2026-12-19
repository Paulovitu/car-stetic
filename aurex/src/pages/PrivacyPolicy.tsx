import { legal, contact } from '../config/site';
import { LegalLayout, LSection, UL } from './LegalLayout';
import { Link } from '../lib/router';
import { useConsent } from '../components/cookies/ConsentProvider';

export default function PrivacyPolicy() {
  const { openPreferences } = useConsent();
  const v = legal.vendors;
  return (
    <LegalLayout title="Privacy Policy">
      <LSection title="1. Who we are">
        <p>
          This website is operated by <strong className="text-cream">{legal.companyName}</strong> (“AUREX”, “we”, “us”), located at {legal.address}.
          For privacy questions, contact us at <a className="text-gold underline" href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>.
        </p>
      </LSection>

      <LSection title="2. Information we collect">
        <UL
          items={[
            <><strong className="text-cream">Information you provide:</strong> when you submit the quote form — full name, email address, phone number, vehicle make and model, service of interest and any additional information you write.</>,
            <><strong className="text-cream">Technical data:</strong> IP address, browser type, device and pages requested, collected automatically in server logs by our hosting provider for security and operation of the site.</>,
            <><strong className="text-cream">Cookie preferences:</strong> your consent choices, the policy version and the date of your choice, stored in your browser.</>,
            <><strong className="text-cream">Optional analytics and marketing data:</strong> only if you allow those categories (see section 6 and our <Link to="/cookie-policy" className="text-gold underline">Cookie Policy</Link>).</>,
          ]}
        />
        <p>We do not intentionally collect sensitive personal information, and we ask that you do not include it in the free-text field.</p>
      </LSection>

      <LSection title="3. How we use information">
        <UL
          items={[
            'To respond to quote requests and communicate with you about services you ask about.',
            'To operate, secure and improve the website and prevent spam or abuse.',
            'To measure site performance and, only with your consent, to analyze usage or measure advertising.',
            'To comply with legal obligations and to protect our rights.',
          ]}
        />
        <p>We do not sell your personal information. [Confirm before launch: if you enable advertising pixels, “sharing” for cross-context behavioral advertising may apply under some state laws.]</p>
      </LSection>

      <LSection title="4. Storage and retention">
        <p>
          Quote requests are transmitted to our form provider and delivered to our business inbox. We keep them for as long as needed to handle your request and
          for [retention period — to be provided], unless a longer period is required by law. Server logs are kept by our hosting provider according to its own retention schedule.
        </p>
        <p>We use reasonable technical and organizational measures (such as HTTPS) to protect data, but no system is completely secure.</p>
      </LSection>

      <LSection title="5. Sharing with third parties and services we use">
        <p>We share data only with service providers who help us run the site, under appropriate terms, and when required by law:</p>
        <UL
          items={[
            <>Website hosting: {v.hosting}.</>,
            <>Quote form delivery: {v.formProvider}.</>,
            <>Images: demonstration photos are loaded from the Unsplash image CDN, which receives your IP address when the page loads. [Remove if images are self-hosted.]</>,
            <>Fonts: this site loads typefaces from Google Fonts, which means your IP address is sent to Google when the page loads. [Remove this line if fonts are self-hosted.]</>,
            <>Bot protection (only if enabled): Cloudflare Turnstile.</>,
            <>Analytics (only with consent, and only if enabled): {v.analytics}.</>,
            <>Advertising measurement (only with consent, and only if enabled): {v.marketing}.</>,
          ]}
        />
        <p>[Owner: delete any service you do not actually use so this policy stays accurate.]</p>
      </LSection>

      <LSection title="6. Cookies and consent">
        <p>
          Necessary storage is always active. Analytics and marketing cookies stay off until you opt in, and you can withdraw consent at any time.{' '}
          <button type="button" onClick={openPreferences} className="text-gold underline underline-offset-2">Open Cookie Settings</button>.
          If your browser sends a Global Privacy Control signal, we treat it as an opt-out of marketing cookies.
        </p>
      </LSection>

      <LSection title="7. Your rights">
        <p>Depending on where you live, you may have the right to:</p>
        <UL
          items={[
            'know and access the personal information we hold about you;',
            'request correction of inaccurate information;',
            'request deletion of your personal information;',
            'opt out of the sale or sharing of personal information (we do not sell it);',
            'limit certain uses of sensitive information (we do not intentionally collect it);',
            'not be discriminated against for exercising your rights;',
            'if the GDPR applies to you: object to or restrict processing, data portability, withdraw consent and lodge a complaint with a supervisory authority.',
          ]}
        />
      </LSection>

      <LSection title="8. How to make a request">
        <p>
          To request access, correction or deletion, email <a className="text-gold underline" href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>
          {contact.phone ? <> or call {contact.phone}</> : null}. We may need to verify your identity, and we will respond within the time required by applicable law
          (generally 45 days under California law, with possible extension).
        </p>
      </LSection>

      <LSection title="9. Children">
        <p>This website is not directed to children under 13 (or 16 where applicable), and we do not knowingly collect their personal information.</p>
      </LSection>

      <LSection title="10. Changes to this policy">
        <p>We may update this policy. The date and version above show the latest revision. When the version changes materially, we will ask for your cookie choices again.</p>
      </LSection>
    </LegalLayout>
  );
}
