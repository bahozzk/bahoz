import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead';
import { VOYAGER_CONFIG } from '../../components/Voyager';
import styles from '../../styles/Legal.module.css';

export default function VoyagerDeleteAccountPage() {
  const c = VOYAGER_CONFIG;
  const mailHref = `mailto:${c.contactEmail}?subject=${encodeURIComponent(
    `${c.appName} Account Deletion Request`
  )}`;

  return (
    <>
      <SeoHead
        title={`Account & Data Deletion | ${c.appName}`}
        description={`Delete your ${c.appName} account in-app, remove Facebook or Google access, or request full data deletion by email.`}
        path={`${c.homePath}/delete-account`}
      />
      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.narrowCard}>
            <Link href={c.homePath} className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to {c.appName}</span>
            </Link>
            <article className={styles.card}>
              <header className={styles.header}>
                <p className={styles.eyebrow}>{c.appName}</p>
                <h1 className={styles.title}>Account &amp; Data Deletion</h1>
                <p className={styles.subtitle}>
                  Last updated: {c.lastUpdated}. Use any method below to delete
                  your {c.appName} account and data or unlink third-party login.
                </p>
              </header>
              <div className={styles.methodList}>
                <section className={styles.methodCard}>
                  <h2 className={styles.methodTitle}>1. In-App Deletion (Recommended)</h2>
                  <p className={styles.bodyText}>Sign in to {c.appName} and go to:</p>
                  <p className={styles.pathBadge}>Settings → Profile → Delete Account</p>
                  <p className={styles.bodyText}>
                    Confirming removes your account, profile, and saved trip itineraries.
                  </p>
                </section>
                <section className={styles.methodCard}>
                  <h2 className={styles.methodTitle}>2. Remove Access via Facebook</h2>
                  <ul className={styles.list}>
                    <li>Open Facebook Settings &amp; Privacy → Settings.</li>
                    <li>Go to <strong>Apps and Websites</strong> (labels may vary slightly by device or language; use Settings search if needed).</li>
                    <li>Select <strong>{c.appName}</strong>, choose <strong>Remove</strong>, and confirm.</li>
                  </ul>
                  <p className={styles.bodyText}>
                    This revokes Facebook login permission. To erase stored app data as well, complete Step 4.
                  </p>
                </section>
                <section className={styles.methodCard}>
                  <h2 className={styles.methodTitle}>3. Remove Access via Google</h2>
                  <ul className={styles.list}>
                    <li>Open <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer" className={styles.inlineLink}>Google Account Permissions</a>.</li>
                    <li>Locate <strong>{c.appName}</strong> in your linked third-party apps.</li>
                    <li>Remove all connections/access for <strong>{c.appName}</strong> and confirm.</li>
                  </ul>
                  <p className={styles.bodyText}>
                    This revokes Google Sign-In access. To erase stored app data as well, complete Step 4.
                  </p>
                </section>
                <section className={styles.methodCard}>
                  <h2 className={styles.methodTitle}>4. Request Full Deletion by Email</h2>
                  <p className={styles.bodyText}>
                    Cannot access the app? Email us from your registered address (or include your account ID and login provider):
                  </p>
                  <p className={styles.bodyText}>
                    <a href={mailHref} className={styles.inlineLink}>{c.contactEmail}</a>
                  </p>
                  <p className={styles.bodyText}>
                    Verified deletion requests are processed within 30 days, unless retention is required by law. See our{' '}
                    <Link href={c.privacyPath} className={styles.inlineLink}>{c.appName} Privacy Policy</Link>.
                  </p>
                </section>
              </div>
            </article>
          </div>
        </div>
      </main>
    </>
  );
}
