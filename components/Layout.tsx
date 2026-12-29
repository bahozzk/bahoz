import type { ReactNode } from 'react';
import type { LanyardData, TabId } from '../types';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import styles from '../styles/Layout.module.css';

interface LayoutProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  presence: LanyardData | null;
  isLoadingPresence: boolean;
  children: ReactNode;
}

export function Layout({
  activeTab,
  onSelectTab,
  presence,
  isLoadingPresence,
  children,
}: LayoutProps) {
  return (
    <main className={styles.main}>
      <Sidebar presence={presence} isLoadingPresence={isLoadingPresence} />

      <div className={styles.mainContent}>
        <Navbar activeTab={activeTab} onSelectTab={onSelectTab} />
        <div className={styles.panelWrapper}>
          {children}
          <Footer />
        </div>
      </div>
    </main>
  );
}
