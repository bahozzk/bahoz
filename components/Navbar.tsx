import { FolderKanban, Heart, Mail, User } from 'lucide-react';
import type { TabId } from '../types';
import { useLanguage } from '../lib/LanguageContext';
import styles from '../styles/Layout.module.css';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export function Navbar({ activeTab, onSelectTab }: NavbarProps) {
  const { t } = useLanguage();

  const items: ReadonlyArray<{
    id: TabId;
    label: string;
    Icon: typeof User;
  }> = [
    { id: 'about', label: t.tabAbout, Icon: User },
    { id: 'projects', label: t.tabProjects, Icon: FolderKanban },
    { id: 'support', label: t.tabSupport, Icon: Heart },
    { id: 'contact', label: t.tabContact, Icon: Mail },
  ];

  return (
    <nav className={styles.navbar} aria-label={t.navLabel}>
      <ul className={styles.navbarList} role="tablist">
        {items.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <li key={id} className={styles.navbarItem} role="presentation">
              <button
                type="button"
                role="tab"
                id={`tab-${id}`}
                aria-selected={isActive}
                aria-controls={`panel-${id}`}
                onClick={() => onSelectTab(id)}
                className={`${styles.navbarLink} ${isActive ? styles.navbarLinkActive : ''}`}
              >
                <Icon size={17} className={styles.navbarIcon} aria-hidden="true" />
                <span className={styles.navbarLabel}>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
