import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';

export const metadata: Metadata = {
  title: 'Terms of Use | ChronoLens',
  description: 'Read the terms that apply when you use ChronoLens.',
};

const UPDATED = 'December 31, 2026';
const MAINTAINER_URL = 'https://github.com/alperyzx';
const SECTIONS = [
  { id: 'service', title: 'The service' },
  { id: 'information', title: 'Educational information' },
  { id: 'acceptable-use', title: 'Acceptable use' },
  { id: 'intellectual-property', title: 'Intellectual property' },
  { id: 'third-parties', title: 'Third-party services' },
  { id: 'availability', title: 'Availability and warranty' },
  { id: 'liability', title: 'Limitation of liability' },
  { id: 'changes', title: 'Changes and governing law' },
  { id: 'contact', title: 'Contact' },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="These terms apply to your access to and use of ChronoLens. By using the service, you agree to these terms. If you do not agree, do not use ChronoLens."
      updated={UPDATED}
      sections={SECTIONS}
    >
      <section id="service">
        <h2>1. The service</h2>
        <p>
          ChronoLens is an informational service for exploring historical events by date and subject. It may
          generate, organize, cache, or update event summaries and provide links to outside sources. Features may
          change, be suspended, or become unavailable without notice.
        </p>
      </section>

      <section id="information">
        <h2>2. Educational information, not advice</h2>
        <p>
          Historical content may be generated or assisted by artificial intelligence and can be incomplete,
          inaccurate, out of date, or presented without important context. Source links are provided for further
          reading, but we do not guarantee that a source is available or supports every detail shown. Verify
          important facts with reliable primary or authoritative sources. ChronoLens is provided for general
          informational and educational purposes only; it is not professional, legal, medical, financial, or other
          specialized advice.
        </p>
      </section>

      <section id="acceptable-use">
        <h2>3. Acceptable use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use ChronoLens in violation of applicable law or another person&apos;s rights.</li>
          <li>Attempt to disrupt, damage, overload, probe, or gain unauthorized access to the service or its systems.</li>
          <li>Use automated requests in a way that unreasonably burdens the service or bypasses its safeguards.</li>
          <li>Submit false or abusive content reports or interfere with the moderation process.</li>
        </ul>
        <p>
          You may report an event using the reporting feature. Reports should be made in good faith and should relate
          to the event being reported.
        </p>
      </section>

      <section id="intellectual-property">
        <h2>4. Intellectual property and third-party material</h2>
        <p>
          The ChronoLens application, its design, and its original materials are protected by applicable intellectual
          property laws. Historical facts themselves are not claimed as exclusive to ChronoLens. Content and links
          from third parties remain subject to their owners&apos; rights and terms. You may use the service for
          personal, lawful purposes, but may not copy, redistribute, or commercially exploit protected parts of the
          service except as allowed by law or with the rights holder&apos;s permission.
        </p>
      </section>

      <section id="third-parties">
        <h2>5. Third-party services and links</h2>
        <p>
          ChronoLens relies on third-party services, including Google Gemini for some generated content, and may link
          to external websites. Those services and websites are governed by their own terms and policies. We do not
          control or endorse their content, availability, or practices, and your use of them is at your own
          discretion.
        </p>
      </section>

      <section id="availability">
        <h2>6. Availability and warranty disclaimer</h2>
        <p>
          To the extent permitted by law, ChronoLens is provided “as is” and “as available,” without warranties of
          any kind, whether express, implied, or statutory, including warranties of accuracy, availability,
          merchantability, fitness for a particular purpose, and non-infringement. We do not promise uninterrupted,
          secure, or error-free operation or that content will meet your needs. Nothing in these terms excludes a
          warranty or right that cannot lawfully be excluded.
        </p>
      </section>

      <section id="liability">
        <h2>7. Limitation of liability</h2>
        <p>
          To the extent permitted by law, the ChronoLens operator will not be liable for indirect, incidental,
          special, consequential, exemplary, or punitive damages, or for loss of data, profits, goodwill, or business
          arising from or related to your use of the service. To the extent liability cannot be excluded, it is
          limited to the minimum amount permitted by applicable law. These terms do not limit liability that cannot
          legally be limited.
        </p>
      </section>

      <section id="changes">
        <h2>8. Suspension, changes, and governing law</h2>
        <p>
          We may restrict or suspend access where reasonably necessary to protect the service, users, or third
          parties, or to comply with law. We may revise these terms by publishing an updated version here. Continued
          use after an update takes effect means you accept the revised terms, to the extent permitted by law.
          Applicable law and dispute procedures are determined by the mandatory laws that apply to you and the
          service; these terms do not remove any rights you have under those laws.
        </p>
      </section>

      <section id="contact">
        <h2>9. Contact</h2>
        <p>
          Questions about these terms may be directed to the ChronoLens maintainer through the{' '}
          <a href={MAINTAINER_URL} target="_blank" rel="noreferrer">public maintainer profile on GitHub</a>.
          Do not post confidential or personal information in public issues or discussions.
        </p>
      </section>
    </LegalPage>
  );
}
