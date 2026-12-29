import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { useLanguage } from '../../lib/LanguageContext';
import { BrandIcon } from '../icons/BrandIcons';
import styles from '../../styles/Panels.module.css';

export function ContactTab() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <article
      id="panel-contact"
      role="tabpanel"
      aria-labelledby="tab-contact"
      className={styles.article}
    >
      <header>
        <h2 className={styles.articleTitle}>{t.contactTitle}</h2>
        <p className={styles.subtitle}>{t.contactSubtitle}</p>
      </header>

      <section className={styles.contactCard}>
        <div className={styles.emailDisplay}>
          <Mail size={20} color="var(--accent-gold)" aria-hidden="true" />
          <span className={styles.emailAddress}>{profile.email}</span>
        </div>

        <div className={styles.contactActions}>
          <a href={`mailto:${profile.email}`} className={styles.primaryBtn}>
            <Mail size={16} aria-hidden="true" />
            <span>{t.sendEmail}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              void handleCopyEmail();
            }}
            className={styles.secondaryBtn}
          >
            {copied ? (
              <Check size={16} aria-hidden="true" />
            ) : (
              <Copy size={16} aria-hidden="true" />
            )}
            <span>{copied ? t.emailCopied : t.copyEmail}</span>
          </button>
        </div>
      </section>

      <section>
        <h3 className={styles.sectionHeading}>{t.contactSocialsTitle}</h3>
        <div className={styles.contactSocialGrid}>
          {socialLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.contactSocialItem}
            >
              <span className={styles.contactSocialIcon}>
                <BrandIcon platform={item.id} />
              </span>
              <span className={styles.contactSocialText}>
                <span className={styles.contactSocialLabel}>{item.label}</span>
                <br />
                <span className={styles.contactSocialHandle}>{item.handle}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
