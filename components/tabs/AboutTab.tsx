import { Code2, Smartphone } from 'lucide-react';
import { languageQualifications } from '../../data/languages';
import { useLanguage } from '../../lib/LanguageContext';
import { FlagIcon } from '../icons/FlagIcons';
import styles from '../../styles/Panels.module.css';

export function AboutTab() {
  const { t } = useLanguage();

  return (
    <article
      id="panel-about"
      role="tabpanel"
      aria-labelledby="tab-about"
      className={styles.article}
    >
      <header>
        <h2 className={styles.articleTitle}>{t.aboutTitle}</h2>
      </header>

      <section className={styles.aboutText}>
        <p>{t.aboutParagraph1}</p>
        <p>{t.aboutParagraph2}</p>
      </section>

      <section>
        <h3 className={styles.sectionHeading}>{t.whatIDoTitle}</h3>
        <div className={styles.focusGrid}>
          <div className={styles.focusCard}>
            <div className={styles.focusIconBox}>
              <Code2 size={22} aria-hidden="true" />
            </div>
            <div>
              <h4 className={styles.focusTitle}>{t.focusWebTitle}</h4>
              <p className={styles.focusDesc}>{t.focusWebDesc}</p>
            </div>
          </div>

          <div className={styles.focusCard}>
            <div className={styles.focusIconBox}>
              <Smartphone size={22} aria-hidden="true" />
            </div>
            <div>
              <h4 className={styles.focusTitle}>{t.focusAppsTitle}</h4>
              <p className={styles.focusDesc}>{t.focusAppsDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className={styles.sectionHeading}>{t.qualificationsTitle}</h3>
        <ul className={styles.langGrid}>
          {languageQualifications.map((lang) => (
            <li key={lang.id} className={styles.langCard}>
              <div className={styles.flagFrame}>
                <FlagIcon code={lang.code} className={styles.flagSvg} />
              </div>
              <div>
                <p className={styles.langLabel}>{t[lang.labelKey]}</p>
                <p className={styles.langLevel}>{lang.level}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
