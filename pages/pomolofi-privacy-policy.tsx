import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { profile } from '../data/profile';
import styles from '../styles/Legal.module.css';

const sections = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'data-collection', label: 'Data Collection' },
  { id: 'ads', label: 'Ads & AdMob' },
  { id: 'subscriptions', label: 'Subscriptions & Billing' },
  { id: 'third-party-services', label: 'Third-Party Services' },
  { id: 'security', label: 'Data Security' },
  { id: 'children', label: "Children's Privacy" },
  { id: 'rights', label: 'GDPR & CCPA Rights' },
  { id: 'contact', label: 'Contact Us' },
];

export default function PomoLofiPrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="PomoLofi Privacy Policy"
        description="Privacy Policy for the PomoLofi Android app."
        path="/pomolofi-privacy-policy"
      />

      <main className={styles.page}>
        <div className={styles.container}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <div className={styles.shell}>
            <aside className={styles.toc} aria-label="Table of contents">
              <p className={styles.tocTitle}>Privacy Policy</p>
              <nav className={styles.tocNav}>
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={styles.tocLink}
                  >
                    {section.label}
                  </a>
                ))}
              </nav>
            </aside>

            <article className={styles.card}>
              <header className={styles.header}>
                <p className={styles.eyebrow}>PomoLofi</p>
                <h1 className={styles.title}>Privacy Policy</h1>
                <p className={styles.subtitle}>
                  Effective date: April 8, 2026. This Privacy Policy explains how
                  we collect, use, disclose, and protect information in the
                  PomoLofi mobile application.
                </p>
              </header>

              <section id="introduction" className={styles.section}>
                <h2 className={styles.sectionHeading}>Introduction</h2>
                <p className={styles.bodyText}>
                  This policy applies to the PomoLofi Android mobile application
                  and related services. By using PomoLofi, you agree to the
                  practices described in this policy.
                </p>
              </section>

              <section id="data-collection" className={styles.section}>
                <h2 className={styles.sectionHeading}>Data Collection</h2>
                <p className={styles.bodyText}>
                  We collect limited account and usage information to operate and
                  improve PomoLofi.
                </p>
                <ul className={styles.list}>
                  <li>
                    <strong>Account data:</strong> When you sign in through
                    Firebase Authentication, we may receive identifiers such as
                    your user ID, email address, and basic profile details.
                  </li>
                  <li>
                    <strong>Usage data:</strong> We may collect app interaction,
                    session, device, and diagnostic data to improve performance
                    and reliability.
                  </li>
                </ul>
              </section>

              <section id="ads" className={styles.section}>
                <h2 className={styles.sectionHeading}>Ads &amp; AdMob</h2>
                <p className={styles.bodyText}>
                  PomoLofi uses Google AdMob, including Rewarded, Interstitial,
                  and Native ad formats. AdMob may use device identifiers,
                  cookies, and similar technologies to deliver and measure ads,
                  including personalized ads where legally permitted.
                </p>
                <p className={styles.bodyText}>
                  You can learn more in Google&apos;s Privacy Policy:{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    https://policies.google.com/privacy
                  </a>
                  .
                </p>
              </section>

              <section id="subscriptions" className={styles.section}>
                <h2 className={styles.sectionHeading}>
                  Subscriptions &amp; Billing
                </h2>
                <p className={styles.bodyText}>
                  We use Google Play Billing for subscription purchases. Payment
                  transactions are processed by Google Play. We do not collect or
                  store raw credit card numbers or full payment card details on
                  our servers.
                </p>
              </section>

              <section id="third-party-services" className={styles.section}>
                <h2 className={styles.sectionHeading}>Third-Party Services</h2>
                <p className={styles.bodyText}>
                  PomoLofi uses third-party services including Google Play
                  Services &amp; Billing, Google AdMob, and Firebase
                  Authentication to provide core app functionality and
                  monetization.
                </p>
                <p className={styles.bodyText}>
                  For account management, we collect and process email addresses
                  through Firebase Authentication (for example, sign-in and
                  account recovery).
                </p>
              </section>

              <section id="security" className={styles.section}>
                <h2 className={styles.sectionHeading}>Data Security</h2>
                <p className={styles.bodyText}>
                  We implement reasonable administrative, technical, and
                  organizational safeguards to protect personal data from
                  unauthorized access, loss, misuse, or alteration. No method of
                  transmission or storage is completely secure, but we work to
                  reduce risk and continuously improve protections.
                </p>
              </section>

              <section id="children" className={styles.section}>
                <h2 className={styles.sectionHeading}>Children&apos;s Privacy</h2>
                <p className={styles.bodyText}>
                  PomoLofi is not intended for children under 13 years of age. We
                  do not knowingly collect personal information from children
                  under 13. If you believe a child has provided personal data,
                  contact us and we will take appropriate steps.
                </p>
              </section>

              <section id="rights" className={styles.section}>
                <h2 className={styles.sectionHeading}>
                  GDPR &amp; CCPA Privacy Rights
                </h2>
                <p className={styles.bodyText}>
                  Depending on your location, you may have rights to access,
                  correct, delete, or restrict processing of your personal data,
                  and to request data portability or opt out of certain data
                  sharing/advertising practices. We will respond to valid
                  requests in accordance with applicable law.
                </p>
              </section>

              <section id="contact" className={styles.section}>
                <h2 className={styles.sectionHeading}>Contact Us</h2>
                <p className={styles.bodyText}>
                  For privacy questions, requests, or complaints, contact us at{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className={styles.inlineLink}
                  >
                    {profile.email}
                  </a>
                  .
                </p>
              </section>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
