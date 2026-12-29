import { useState } from 'react';
import { ChevronDown, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { socialLinks } from '../data/socials';
import { useLanguage } from '../lib/LanguageContext';
import { getDiscordAvatarUrl } from '../hooks/useLanyard';
import type { LanyardData } from '../types';
import { BrandIcon } from './icons/BrandIcons';
import { DiscordStatus, hasDiscordActivity } from './DiscordStatus';
import { LanguageSwitcher } from './LanguageSwitcher';
import styles from '../styles/Layout.module.css';

interface SidebarProps {
  presence: LanyardData | null;
  isLoadingPresence: boolean;
}

export function Sidebar({ presence }: SidebarProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  const resolvedAvatar = getDiscordAvatarUrl(presence, profile.fallbackAvatar);
  const avatarSrc =
    failedAvatarUrl === resolvedAvatar ? profile.fallbackAvatar : resolvedAvatar;
  const discordState = presence?.discord_status ?? 'offline';
  const showActivity = hasDiscordActivity(presence);

  return (
    <aside className={`${styles.sidebar} ${expanded ? styles.sidebarExpanded : ''}`}>
      <div className={styles.sidebarInfo}>
        <div className={styles.avatarWrapper}>
          <div className={styles.avatarBox}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarSrc}
              alt={`${profile.name} avatar`}
              width={80}
              height={80}
              className={styles.avatarImg}
              onError={() => {
                if (failedAvatarUrl !== resolvedAvatar) {
                  setFailedAvatarUrl(resolvedAvatar);
                }
              }}
            />
          </div>
          <span
            className={styles.statusDot}
            data-status={discordState}
            title={`Discord: ${discordState}`}
            aria-label={`Discord status: ${discordState}`}
          />
        </div>

        <div className={styles.infoContent}>
          <h1 className={styles.name}>{profile.name}</h1>
          <p className={styles.roleBadge}>{t.heroRole}</p>
        </div>

        <button
          type="button"
          className={styles.moreBtn}
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls="sidebar-details"
        >
          <span className={styles.moreBtnText}>
            {expanded ? t.hideContacts : t.showContacts}
          </span>
          <ChevronDown
            size={18}
            className={`${styles.moreBtnIcon} ${expanded ? styles.moreBtnIconOpen : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Live activity renders only when Spotify or a Discord activity is active */}
      <div id="sidebar-details" className={styles.sidebarDetails}>
        <div className={styles.sidebarDetailsInner}>
          <div className={styles.separator} />

          <p className={styles.bio}>{t.heroBio}</p>

          <DiscordStatus status={presence} />

          <div
            className={`${styles.separator} ${
              showActivity ? '' : styles.separatorDesktopOnly
            }`}
          />

          <div className={styles.contactRow}>
            <div className={styles.iconBox}>
              <Mail size={16} aria-hidden="true" />
            </div>
            <div className={styles.contactText}>
              <p className={styles.contactTitle}>{t.emailLabel}</p>
              <a href={`mailto:${profile.email}`} className={styles.contactLink}>
                {profile.email}
              </a>
            </div>
          </div>

          <div className={styles.separator} />

          <div className={styles.sidebarFooterControls}>
            <LanguageSwitcher />
            <ul className={styles.socialList} aria-label={t.socialsLabel}>
              {socialLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className={styles.socialLink}
                  >
                    <BrandIcon platform={item.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
}
