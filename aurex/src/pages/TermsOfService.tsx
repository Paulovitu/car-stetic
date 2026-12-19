import { legal, contact } from '../config/site';
import { LegalLayout, LSection, UL } from './LegalLayout';

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service">
      <LSection title="1. Acceptance">
        <p>
          By using this website you agree to these Terms. The site is operated by <strong className="text-cream">{legal.companyName}</strong>. If you do not agree, do not use the site.
        </p>
      </LSection>

      <LSection title="2. Use of the website">
        <p>You agree to use the site lawfully and not to:</p>
        <UL
          items={[
            'submit false, misleading or unauthorized information;',
            'attempt to disrupt, scan, or gain unauthorized access to the site or its systems;',
            'use automated means (bots, scrapers) to submit forms or collect data;',
            'infringe the rights of others.',
          ]}
        />
      </LSection>

      <LSection title="3. Services and quotes">
        <p>
          Descriptions of services and packages on this site are for general information. Packages and prices shown are indicative, and final scope, price and timing
          are confirmed in a written quote. Submitting the quote form does not create a booking or a binding contract. Quotes may vary by vehicle size, condition and requirements.
        </p>
      </LSection>

      <LSection title="4. Scheduling and cancellation">
        <p>[Owner: describe appointment, deposit, rescheduling and cancellation terms here, or delete this section if they are not offered. Example fields: notice period, fees, late arrivals.]</p>
      </LSection>

      <LSection title="5. Intellectual property">
        <p>
          The AUREX name, logo, text, graphics, images and code on this site are owned by or licensed to {legal.companyName} and are protected by applicable laws.
          You may not copy, modify or distribute them without written permission. Images marked or described as illustrative do not represent completed work.
        </p>
      </LSection>

      <LSection title="6. Third-party links">
        <p>The site may link to third-party websites. We do not control them and are not responsible for their content or practices.</p>
      </LSection>

      <LSection title="7. Disclaimers and limitation of liability">
        <p>
          The website is provided “as is” and “as available” without warranties of any kind, to the extent permitted by law. To the extent permitted by law,
          {' '}{legal.companyName} will not be liable for indirect, incidental or consequential damages arising from your use of the website. Nothing here limits liability that cannot be limited by law.
          [Attorney to review and adapt, including any service-related warranty and liability terms.]
        </p>
      </LSection>

      <LSection title="8. Governing law">
        <p>These Terms are governed by the laws of {legal.jurisdiction}, without regard to conflict-of-law rules. [Attorney to confirm venue and dispute-resolution terms.]</p>
      </LSection>

      <LSection title="9. Changes">
        <p>We may update these Terms from time to time. The updated version applies from the date shown above. Continued use of the site means you accept the changes.</p>
      </LSection>

      <LSection title="10. Contact">
        <p>
          {legal.companyName}, {legal.address}. Email: <a className="text-gold underline" href={`mailto:${contact.email}`}>{contact.email}</a>. Phone: {contact.phone}.
        </p>
      </LSection>
    </LegalLayout>
  );
}
