import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { profile } from '../data/profile';
import styles from '../styles/Legal.module.css';

export default function DeleteAccountPage() {
  return (
    <>
      <SeoHead
        title="Delete Account | PomoLofi"
        description="Delete your PomoLofi account from the app or request deletion by email."
        path="/delete-account"
      />

      <main className={styles.page}>
        <div className={styles.container}>
          <div className={styles.narrowCard}>
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>

            <section className={styles.card}>
              <header className={styles.header}>
                <p className={styles.eyebrow}>PomoLofi</p>
                <h1 className={styles.title}>Delete Account</h1>
                <p className={styles.subtitle}>
                  You can permanently delete your PomoLofi account using one of
                  the following methods.
                </p>
              </header>

              <div className={styles.methodList}>
                <article className={styles.methodCard}>
                  <h2 className={styles.methodTitle}>
                    Method 1 — In-App Deletion
                  </h2>
                  <p className={styles.bodyText}>Open the app and follow:</p>
                  <p className={styles.pathBadge}>
                    Settings → Profile → Delete Account
                  </p>
                </article>

                <article className={styles.methodCard}>
                  <h2 className={styles.methodTitle}>
                    Method 2 — Email Request
                  </h2>
                  <p className={styles.bodyText}>
                    If you cannot access the app, request account deletion by
                    email:
                  </p>
                  <p className={styles.bodyText}>
                    <a
                      href={`mailto:${profile.email}`}
                      className={styles.inlineLink}
                    >
                      {profile.email}
                    </a>
                  </p>
                </article>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
