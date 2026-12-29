import { Globe } from 'lucide-react';
import { LOCALES } from '../i18n';
import { useLanguage } from '../lib/LanguageContext';
import styles from '../styles/Layout.module.css';

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div className={styles.langSwitcher} role="group" aria-label={t.languageLabel}>
      <Globe size={14} className={styles.langIcon} aria-hidden="true" />
      <div className={styles.langButtons}>
        {LOCALES.map(({ code, label }) => {
          const isActive = locale === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setLocale(code)}
              aria-pressed={isActive}
              className={`${styles.langBtn} ${isActive ? styles.langBtnActive : ''}`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
