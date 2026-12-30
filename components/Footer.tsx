import { profile } from '../data/profile';
import { useLanguage } from '../lib/LanguageContext';
import { GitHubIcon } from './icons/BrandIcons';
import styles from '../styles/Layout.module.css';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <p className={styles.footerCopy}>
          © {year} {profile.name}
        </p>

        <div className={styles.footerLinks}>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            <GitHubIcon className={styles.footerGitHubIcon} />
            <span>{t.viewOnGithub}</span>
          </a>
        </div>
      </div>

      <p className={styles.footerCredit}>{t.layoutCredit}</p>
    </footer>
  );
}
