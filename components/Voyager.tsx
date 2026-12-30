import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Compass, Globe, Lock, Mail } from 'lucide-react';
import { SeoHead } from './SeoHead';
import { profile } from '../data/profile';
import styles from '../styles/Legal.module.css';

export const VOYAGER_CONFIG = {
  appName: 'Voyager',
  developerName: profile.name,
  contactEmail: profile.email,
  homePath: '/voyager',
  privacyPath: '/voyager/privacy-policy',
  effectiveDate: 'April 8, 2026',
  lastUpdated: 'December 30, 2026',
  platform: 'Android Mobile Application',
  // Set false for any service Voyager does not use
  usesGoogleSignIn: true,
  usesFirebaseAuth: true,
  usesAdMob: true,
  usesPlayBilling: true,
  tagline: 'An independent Interrail and DiscoverEU trip organizer for travelers exploring Europe by train.',
  metaDescription: 'Voyager helps Interrail Pass and DiscoverEU travelers organize European rail itineraries, travel days, stops, and trip notes in one place.',
  privacyMetaDescription: 'Privacy Policy for Voyager, an Interrail and DiscoverEU trip organizer app covering account, itinerary, and Google Sign-In data.',
  purposeSummary: 'Voyager helps travelers who purchased an Interrail Pass or won a DiscoverEU pass organize their European rail journey—structuring stops, travel dates, routes, and trip notes in one place.',
  disclaimer: 'Voyager is an independent app developed by Bahoz and is not affiliated with, sponsored by, or endorsed by Interrail, Eurail, DiscoverEU, or the European Commission.',
  features: [
    { title: 'Multi-City Itinerary Planning', description: 'Add European cities, arrange stops in order, and visualize your Interrail or DiscoverEU route.' },
    { title: 'Travel Days & Schedule', description: 'Track trip dates, city durations, and travel days to manage your pass smoothly.' },
    { title: 'Notes & Stay Details', description: 'Save reservation reminders, accommodation notes, station info, and checklists per stop.' },
    { title: 'Optional Google Sign-In', description: 'Sign in with Google to create your profile and keep your trip plans linked to your account.' },
  ],
  googleScopesNote: 'When you sign in with Google, Voyager requests only basic profile info (email address, display name, and profile picture) to create and authenticate your account.',
} as const;

const s: Record<string, CSSProperties> = {
  footer: { marginTop: 32, paddingTop: 20, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 20px', fontSize: 13, color: 'var(--text-muted)' },
  footerNav: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 18px' },
  ctaRow: { display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 },
  btnPrimary: { display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 42, padding: '0 18px', borderRadius: 'var(--radius-control)', background: 'var(--accent)', color: 'var(--surface-canvas)', fontSize: 14, fontWeight: 600, textDecoration: 'none' },
  btnSecondary: { display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 42, padding: '0 18px', borderRadius: 'var(--radius-control)', background: 'var(--surface-inset)', border: '1px solid var(--border-subtle)', color: 'var(--text-primary)', fontSize: 14, fontWeight: 500, textDecoration: 'none' },
  iconRow: { display: 'inline-flex', alignItems: 'center', gap: 8 },
  note: { fontSize: 13, lineHeight: 1.6, color: 'var(--text-muted)', background: 'var(--surface-inset)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-control)', padding: '12px 14px' },
};

function VoyagerFooter() {
  return (
    <footer style={s.footer}>
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} {VOYAGER_CONFIG.appName} · {VOYAGER_CONFIG.developerName}</p>
      <nav aria-label="Voyager footer" style={s.footerNav}>
        <Link href={VOYAGER_CONFIG.homePath} className={styles.inlineLink}>{VOYAGER_CONFIG.appName}</Link>
        <Link href={VOYAGER_CONFIG.privacyPath} className={styles.inlineLink}>Privacy Policy</Link>
        <Link href="/voyager/delete-account" className={styles.inlineLink}>Data Deletion</Link>
        <a href={`mailto:${VOYAGER_CONFIG.contactEmail}`} className={styles.inlineLink}>Contact</a>
        <Link href="/" className={styles.inlineLink}>Portfolio</Link>
      </nav>
    </footer>
  );
}

export function VoyagerHomePage() {
  return (
    <>
      <SeoHead title={`${VOYAGER_CONFIG.appName} — Interrail & DiscoverEU Trip Organizer`} description={VOYAGER_CONFIG.metaDescription} path={VOYAGER_CONFIG.homePath} />
      <main className={styles.page}>
        <div className={styles.container}>
          <Link href="/" className={styles.backLink}><ArrowLeft size={16} aria-hidden="true" /><span>Back to portfolio</span></Link>
          <article className={styles.card}>
            <header className={styles.header}>
              <p className={styles.eyebrow}>Interrail &amp; DiscoverEU · {VOYAGER_CONFIG.platform}</p>
              <h1 className={styles.title}>{VOYAGER_CONFIG.appName}</h1>
              <p className={styles.subtitle}>{VOYAGER_CONFIG.tagline}</p>
              <div style={s.ctaRow}>
                <Link href={VOYAGER_CONFIG.privacyPath} style={s.btnPrimary}><Lock size={15} aria-hidden="true" /><span>Privacy Policy</span></Link>
                <a href={`mailto:${VOYAGER_CONFIG.contactEmail}`} style={s.btnSecondary}><Mail size={15} aria-hidden="true" /><span>{VOYAGER_CONFIG.contactEmail}</span></a>
              </div>
            </header>
            <section className={styles.section}>
              <h2 className={styles.sectionHeading} style={s.iconRow}><Compass size={18} aria-hidden="true" /><span>About {VOYAGER_CONFIG.appName}</span></h2>
              <p className={styles.bodyText}>{VOYAGER_CONFIG.purposeSummary}</p>
              <p className={styles.bodyText}>This public page explains {VOYAGER_CONFIG.appName}&apos;s purpose and features without requiring sign-in.</p>
              <p style={s.note}>{VOYAGER_CONFIG.disclaimer}</p>
            </section>
            <section className={styles.section}>
              <h2 className={styles.sectionHeading}>Key Features</h2>
              <div className={styles.methodList}>
                {VOYAGER_CONFIG.features.map((f) => (
                  <div key={f.title} className={styles.methodCard}>
                    <h3 className={styles.methodTitle} style={s.iconRow}><CheckCircle2 size={16} aria-hidden="true" /><span>{f.title}</span></h3>
                    <p className={styles.bodyText}>{f.description}</p>
                  </div>
                ))}
              </div>
            </section>
            {VOYAGER_CONFIG.usesGoogleSignIn && (
              <section className={styles.section}>
                <h2 className={styles.sectionHeading} style={s.iconRow}><Globe size={18} aria-hidden="true" /><span>Google Sign-In</span></h2>
                <p className={styles.bodyText}>{VOYAGER_CONFIG.googleScopesNote} Data is used strictly for authentication and is never sold or used for personalized ads. See our <Link href={VOYAGER_CONFIG.privacyPath} className={styles.inlineLink}>Privacy Policy</Link>.</p>
              </section>
            )}
            <section className={styles.section}>
              <h2 className={styles.sectionHeading}>Support &amp; Contact</h2>
              <p className={styles.bodyText}>Developed by {VOYAGER_CONFIG.developerName}. Email <a href={`mailto:${VOYAGER_CONFIG.contactEmail}`} className={styles.inlineLink}>{VOYAGER_CONFIG.contactEmail}</a> for support or account deletion requests.</p>
            </section>
            <VoyagerFooter />
          </article>
        </div>
      </main>
    </>
  );
}

export function VoyagerPrivacyPolicyPage() {
  const c = VOYAGER_CONFIG;
  const sections = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'data-collection', label: 'Information We Collect' },
    ...(c.usesGoogleSignIn ? [{ id: 'google-user-data', label: 'Google User Data' }] : []),
    { id: 'how-we-use', label: 'How We Use Data' },
    ...(c.usesAdMob ? [{ id: 'ads', label: 'Ads & AdMob' }] : []),
    ...(c.usesPlayBilling ? [{ id: 'subscriptions', label: 'Subscriptions & Billing' }] : []),
    { id: 'third-party-services', label: 'Third-Party Services' },
    { id: 'retention-deletion', label: 'Retention & Deletion' },
    { id: 'security', label: 'Data Security' },
    { id: 'children', label: "Children's Privacy" },
    { id: 'rights', label: 'GDPR & CCPA Rights' },
    { id: 'changes', label: 'Policy Changes' },
    { id: 'contact', label: 'Contact Us' },
  ];
  const thirdParty: string[] = [];
  if (c.usesGoogleSignIn) thirdParty.push('Google Sign-In (OAuth 2.0)');
  if (c.usesFirebaseAuth) thirdParty.push('Firebase Authentication');
  if (c.usesPlayBilling) thirdParty.push('Google Play Services & Billing');
  if (c.usesAdMob) thirdParty.push('Google AdMob');

  return (
    <>
      <SeoHead title={`${c.appName} Privacy Policy`} description={c.privacyMetaDescription} path={c.privacyPath} />
      <main className={styles.page}>
        <div className={styles.container}>
          <Link href={c.homePath} className={styles.backLink}><ArrowLeft size={16} aria-hidden="true" /><span>Back to {c.appName}</span></Link>
          <div className={styles.shell}>
            <aside className={styles.toc} aria-label="Table of contents">
              <p className={styles.tocTitle}>Privacy Policy</p>
              <nav className={styles.tocNav}>
                {sections.map((item) => (<a key={item.id} href={`#${item.id}`} className={styles.tocLink}>{item.label}</a>))}
              </nav>
            </aside>
            <article className={styles.card}>
              <header className={styles.header}>
                <p className={styles.eyebrow}>{c.appName}</p>
                <h1 className={styles.title}>{c.appName} Privacy Policy</h1>
                <p className={styles.subtitle}>Effective: {c.effectiveDate} · Updated: {c.lastUpdated}. How {c.developerName} collects, uses, and protects information in {c.appName} (Interrail &amp; DiscoverEU trip organizer).</p>
              </header>
              <section id="introduction" className={styles.section}>
                <h2 className={styles.sectionHeading}>Introduction</h2>
                <p className={styles.bodyText}>This policy applies to the {c.appName} {c.platform} and its official page at <Link href={c.homePath} className={styles.inlineLink}>bahozk.me{c.homePath}</Link>. By using {c.appName}, you agree to this policy.</p>
                <p className={styles.bodyText}>{c.disclaimer}</p>
              </section>
              <section id="data-collection" className={styles.section}>
                <h2 className={styles.sectionHeading}>Information We Collect</h2>
                <ul className={styles.list}>
                  <li><strong>Account data:</strong> Identifiers from {c.usesFirebaseAuth ? 'Firebase Authentication or ' : ''}Google Sign-In (user ID, email, display name, profile picture).</li>
                  <li><strong>Trip &amp; itinerary data:</strong> Cities, travel dates, stops, and personal notes you enter to organize your Interrail or DiscoverEU journey.</li>
                  <li><strong>Usage &amp; diagnostics:</strong> Interaction events, device model, OS version, crash logs, and performance data.</li>
                  <li><strong>Support messages:</strong> Your email and message content when you contact us.</li>
                </ul>
              </section>
              {c.usesGoogleSignIn && (
                <section id="google-user-data" className={styles.section}>
                  <h2 className={styles.sectionHeading}>Google User Data &amp; Limited Use</h2>
                  <p className={styles.bodyText}>{c.googleScopesNote}</p>
                  <ul className={styles.list}>
                    <li><strong>Purpose limitation:</strong> Used only for authentication, profile display, and core trip-organizing features.</li>
                    <li><strong>No sale or ads:</strong> Never sold, sent to brokers, or used for personalized advertising.</li>
                    <li><strong>Limited Use:</strong> Use and transfer of Google API data adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>Google API Services User Data Policy</a>, including Limited Use requirements.</li>
                    <li><strong>Human access:</strong> No human reads Google user data except for security, legal compliance, or consented support.</li>
                  </ul>
                </section>
              )}
              <section id="how-we-use" className={styles.section}>
                <h2 className={styles.sectionHeading}>How We Use Information</h2>
                <ul className={styles.list}>
                  <li>Authenticate users and manage accounts securely.</li>
                  <li>Store and display your Interrail and DiscoverEU itineraries in {c.appName}.</li>
                  <li>Maintain reliability, fix crashes, prevent abuse, respond to requests, and meet legal obligations.</li>
                </ul>
              </section>
              {c.usesAdMob && (
                <section id="ads" className={styles.section}>
                  <h2 className={styles.sectionHeading}>Advertising &amp; AdMob</h2>
                  <p className={styles.bodyText}>{c.appName} may show Google AdMob ads (Rewarded, Interstitial, Native). AdMob uses device identifiers per law and does not receive Google Sign-In/OAuth data. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>Google&apos;s Privacy Policy</a>.</p>
                </section>
              )}
              {c.usesPlayBilling && (
                <section id="subscriptions" className={styles.section}>
                  <h2 className={styles.sectionHeading}>Subscriptions &amp; Billing</h2>
                  <p className={styles.bodyText}>Optional purchases are processed by Google Play Billing. We do not collect or store payment card numbers.</p>
                </section>
              )}
              <section id="third-party-services" className={styles.section}>
                <h2 className={styles.sectionHeading}>Third-Party Services</h2>
                <ul className={styles.list}>{thirdParty.map((svc) => (<li key={svc}>{svc}</li>))}</ul>
                <p className={styles.bodyText}>Each provider processes data under its own privacy policy. We do not sell personal information.</p>
              </section>
              <section id="retention-deletion" className={styles.section}>
                <h2 className={styles.sectionHeading}>Data Retention &amp; Deletion</h2>
                <p className={styles.bodyText}>We keep account and trip data only while your account is active or legally required. Email <a href={`mailto:${c.contactEmail}`} className={styles.inlineLink}>{c.contactEmail}</a> to request deletion, or revoke access anytime in <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>Google Account Permissions</a>.</p>
              </section>
              <section id="security" className={styles.section}>
                <h2 className={styles.sectionHeading}>Data Security</h2>
                <p className={styles.bodyText}>We use HTTPS/TLS encryption, restricted access, and trusted cloud providers to protect personal data against unauthorized access, loss, or misuse.</p>
              </section>
              <section id="children" className={styles.section}>
                <h2 className={styles.sectionHeading}>Children&apos;s Privacy</h2>
                <p className={styles.bodyText}>{c.appName} is not intended for children under 13, and we do not knowingly collect their personal data. Contact us to remove any such data.</p>
              </section>
              <section id="rights" className={styles.section}>
                <h2 className={styles.sectionHeading}>GDPR &amp; CCPA Rights</h2>
                <p className={styles.bodyText}>Depending on your region (EEA, UK, California), you may request access, correction, deletion, restriction, or portability of your data via <a href={`mailto:${c.contactEmail}`} className={styles.inlineLink}>{c.contactEmail}</a>.</p>
              </section>
              <section id="changes" className={styles.section}>
                <h2 className={styles.sectionHeading}>Changes to This Policy</h2>
                <p className={styles.bodyText}>Updates will be posted here with a revised &ldquo;Updated&rdquo; date.</p>
              </section>
              <section id="contact" className={styles.section}>
                <h2 className={styles.sectionHeading}>Contact Us</h2>
                <p className={styles.bodyText}>Questions or requests: <a href={`mailto:${c.contactEmail}`} className={styles.inlineLink}>{c.contactEmail}</a>.</p>
              </section>
              <VoyagerFooter />
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
