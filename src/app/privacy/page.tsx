import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';

export const metadata: Metadata = {
  title: 'Privacy Policy | ChronoLens',
  description: 'Learn what information ChronoLens processes, how it is used, and the choices available to you.',
};

const UPDATED = 'December 31, 2026';
const MAINTAINER_URL = 'https://github.com/alperyzx';
const SECTIONS = [
  { id: 'operator', title: 'Who operates ChronoLens' },
  { id: 'information', title: 'Information processed' },
  { id: 'providers', title: 'AI and service providers' },
  { id: 'external-sites', title: 'Sources and external websites' },
  { id: 'retention', title: 'Retention and your choices' },
  { id: 'children', title: "Children's privacy" },
  { id: 'changes', title: 'Changes and contact' },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains how ChronoLens handles information when you browse historical events, use the reporting feature, or visit the site. ChronoLens does not require an account."
      updated={UPDATED}
      sections={SECTIONS}
    >
      <section id="operator">
        <h2>1. Who operates ChronoLens</h2>
        <p>
          ChronoLens is operated by its maintainer, <a href={MAINTAINER_URL} target="_blank" rel="noreferrer">@alperyzx on GitHub</a>.
          For privacy questions or requests, use that profile to reach the maintainer. Do not include sensitive
          personal information in a public issue or discussion.
        </p>
      </section>

      <section id="information">
        <h2>2. Information processed</h2>
        <ul>
          <li>
            <strong>Browser storage.</strong> ChronoLens saves your selected day/week view and date offsets in
            your browser&apos;s local storage. It also caches historical event results locally to make repeat visits
            faster (normally for up to 7 days for day results and 14 days for week results), remembers which events
            you reported or hid, and stores your optional analytics consent choice. This information stays in your
            browser unless you clear the site&apos;s storage; it is not linked to an account.
          </li>
          <li>
            <strong>Content reports.</strong> If you report an event, the event title, category, and date are sent
            to our server so we can count reports and moderate content. The server stores report counts and related
            event details; report records are routinely cleared on a weekly cycle. A random, pseudonymous visitor
            identifier is stored in an HTTP-only cookie for up to 90 days to help prevent repeated reports of the
            same event. The identifier is not your name or email address.
          </li>
          <li>
            <strong>Service requests and security.</strong> When your browser requests pages or services, our
            hosting and infrastructure providers may process technical information such as IP address, browser
            information, request time, and diagnostic logs as part of delivering and securing the service. We do
            not use this information to create user accounts.
          </li>
          <li>
            <strong>Administrator access.</strong> The private content-administration area uses a short-lived,
            HTTP-only session cookie when an authorized administrator signs in. It is not used for ordinary
            visitors.
          </li>
        </ul>
      </section>

      <section id="providers">
        <h2>3. Artificial intelligence and service providers</h2>
        <p>
          ChronoLens uses Google&apos;s Gemini API to generate historical-event selections and summaries. A generation
          request can include the selected date, time period, subject category, and event context needed to produce
          or refresh results. Please do not submit private or sensitive information; the service is not designed
          to process it. Google processes API requests under its applicable terms and privacy documentation. See
          the <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google Privacy Policy</a>.
        </p>
        <p>
          ChronoLens uses Google Tag Manager to load Google Analytics 4 (GA4). The tag manager and GA4 are not
          loaded until you choose “Accept analytics.” If you allow analytics, GA4 may process page visits, configured
          interaction events, device and browser details, online identifiers or cookies, and information such as
          approximate location derived from network data. GA4 tags and the information they collect may change if
          the container configuration changes. You can reject analytics or change your choice at any time using
          “Cookie settings” in the footer. Google&apos;s handling of information is described in its privacy
          documentation linked above.
        </p>
        <p>
          Event results and moderation data may be held in server-side caches or a database configured by the
          operator, including MongoDB when enabled, with local server storage used as a fallback in some
          environments. Infrastructure providers process data as needed to host and operate ChronoLens. We do not
          sell personal information.
        </p>
      </section>

      <section id="external-sites">
        <h2>4. Sources and external websites</h2>
        <p>
          Event source links may take you to third-party websites. If you follow one, that site receives information
          according to its own privacy practices. ChronoLens also checks candidate source links from its server to
          confirm that they are reachable and point to supported page types. We do not control third-party sites or
          their data practices.
        </p>
      </section>

      <section id="retention">
        <h2>5. Retention and your choices</h2>
        <p>
          Browser preferences and cached results remain until they expire or you clear ChronoLens site data in your
          browser. The report-prevention cookie expires after 90 days. Server-side report records are routinely
          cleared weekly; generated event data may remain in cache for the period needed to provide the service.
          Infrastructure providers may retain operational logs under their own retention practices.
        </p>
        <p>
          You can clear browser cookies and local storage at any time using your browser settings. Depending on your
          location, you may have rights to request access to, correction of, or deletion of personal information.
          You can change or withdraw analytics consent through “Cookie settings” in the footer; clearing the site&apos;s
          local storage also removes the saved choice. Because ChronoLens has no user accounts and report records
          are associated with events rather than named profiles, we may need enough information to identify a
          relevant record before we can respond. Contact the maintainer using the profile above and applicable
          requests will be handled as required by law.
        </p>
      </section>

      <section id="children">
        <h2>6. Children&apos;s privacy</h2>
        <p>
          ChronoLens is a general-audience informational service and is not designed to collect personal information
          from children. If you believe a child has provided personal information to the service, contact the
          maintainer so the matter can be reviewed.
        </p>
      </section>

      <section id="changes">
        <h2>7. Changes and contact</h2>
        <p>
          We may update this policy as the service or its providers change. The latest version will be published on
          this page with its updated date. For questions or privacy requests, use the maintainer contact route in
          Section 1; please avoid sending private details through public GitHub posts.
        </p>
      </section>
    </LegalPage>
  );
}
