import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import { Layout } from '../components/Layout';
import { SeoHead } from '../components/SeoHead';
import { AboutTab } from '../components/tabs/AboutTab';
import { ProjectsTab } from '../components/tabs/ProjectsTab';
import { SupportTab } from '../components/tabs/SupportTab';
import { ContactTab } from '../components/tabs/ContactTab';
import type { PaymentReturnStatus } from '../components/donation/DonationForm';
import { profile } from '../data/profile';
import { useLanyard } from '../hooks/useLanyard';
import { useLanguage } from '../lib/LanguageContext';
import type { TabId } from '../types';

const VALID_TABS: readonly TabId[] = ['about', 'projects', 'support', 'contact'];

function parseHashTab(hash: string): TabId | null {
  const cleaned = hash.replace(/^#/, '').toLowerCase();
  return VALID_TABS.includes(cleaned as TabId) ? (cleaned as TabId) : null;
}

function parseRedirectStatus(value: string | string[] | undefined): PaymentReturnStatus {
  if (value === 'succeeded' || value === 'failed' || value === 'canceled') {
    return value;
  }
  return null;
}

export default function HomePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { status: presence, isLoading: isLoadingPresence } = useLanyard(profile.discordId);

  const [selectedTab, setSelectedTab] = useState<TabId>('about');
  const [dismissedRedirect, setDismissedRedirect] = useState(false);

  const queryRedirectStatus = router.isReady
    ? parseRedirectStatus(router.query.redirect_status)
    : null;
  const paymentReturnStatus = dismissedRedirect ? null : queryRedirectStatus;
  const activeTab: TabId = paymentReturnStatus ? 'support' : selectedTab;

  // Sync tab with URL hash on initial load & browser back/forward
  useEffect(() => {
    const syncFromHash = () => {
      const fromHash = parseHashTab(window.location.hash);
      if (fromHash) setSelectedTab(fromHash);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleSelectTab = useCallback(
    (tab: TabId) => {
      setSelectedTab(tab);
      if (queryRedirectStatus && !dismissedRedirect) {
        setDismissedRedirect(true);
        void router.replace(`/#${tab}`, undefined, { shallow: true });
        return;
      }
      if (typeof window !== 'undefined') {
        const nextHash = `#${tab}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [dismissedRedirect, queryRedirectStatus, router]
  );

  const handleResetPaymentStatus = useCallback(() => {
    setDismissedRedirect(true);
    setSelectedTab('support');
    void router.replace('/#support', undefined, { shallow: true });
  }, [router]);

  return (
    <>
      <SeoHead description={t.metaDescription} path="/" />

      <Layout
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        presence={presence}
        isLoadingPresence={isLoadingPresence}
      >
        {activeTab === 'about' && <AboutTab />}
        {activeTab === 'projects' && <ProjectsTab />}
        {activeTab === 'support' && (
          <SupportTab
            paymentReturnStatus={paymentReturnStatus}
            onResetPaymentStatus={handleResetPaymentStatus}
          />
        )}
        {activeTab === 'contact' && <ContactTab />}
      </Layout>
    </>
  );
}
