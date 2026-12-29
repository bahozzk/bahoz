import { Gamepad2, Music, Radio, Sparkles, Tv } from 'lucide-react';
import type { LanyardActivity, LanyardData } from '../types';
import { useLanguage } from '../lib/LanguageContext';
import styles from '../styles/Layout.module.css';

interface DiscordStatusProps {
  status: LanyardData | null;
  isLoading: boolean;
}

function getActivityImageUrl(activity: LanyardActivity): string | null {
  const large = activity.assets?.large_image;
  if (!large) return null;
  if (large.startsWith('mp:external/')) {
    return large.replace('mp:external/', 'https://media.discordapp.net/external/');
  }
  if (large.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${large.replace('spotify:', '')}`;
  }
  if (activity.application_id) {
    return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${large}.png`;
  }
  return null;
}

export function DiscordStatus({ status, isLoading }: DiscordStatusProps) {
  const { t } = useLanguage();

  const state = status?.discord_status ?? 'offline';
  const statusLabel =
    state === 'online'
      ? t.discordStatusOnline
      : state === 'idle'
      ? t.discordStatusIdle
      : state === 'dnd'
      ? t.discordStatusDnd
      : t.discordStatusOffline;

  // Prefer structured Spotify payload when listening
  if (status?.listening_to_spotify && status.spotify) {
    const { song, artist, album_art_url } = status.spotify;
    return (
      <div className={styles.presencePill} aria-live="polite">
        <div className={styles.presenceThumb}>
          {album_art_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={album_art_url} alt={song} className={styles.presenceImg} />
          ) : (
            <Music size={14} className={styles.presenceIconSpotify} aria-hidden="true" />
          )}
        </div>
        <div className={styles.presenceText}>
          <span className={styles.presenceLabel}>{t.discordListeningTo}</span>
          <span className={styles.presenceValue}>
            {song} {t.discordBy} {artist}
          </span>
        </div>
      </div>
    );
  }

  // Fallback to primary Discord activity (excluding custom status type 4 when others exist)
  const activities = status?.activities ?? [];
  const primaryActivity =
    activities.find((a) => a.type !== 4) ?? activities[0] ?? null;

  if (primaryActivity) {
    const verb =
      primaryActivity.type === 2
        ? t.discordListeningTo
        : primaryActivity.type === 1
        ? t.discordStreaming
        : primaryActivity.type === 3
        ? t.discordWatching
        : primaryActivity.type === 5
        ? t.discordCompeting
        : primaryActivity.type === 4
        ? t.discordActiveIn
        : t.discordPlaying;

    const thumbUrl = getActivityImageUrl(primaryActivity);
    const detail =
      primaryActivity.type === 4
        ? primaryActivity.state || primaryActivity.name
        : [primaryActivity.name, primaryActivity.details].filter(Boolean).join(' — ');

    return (
      <div className={styles.presencePill} aria-live="polite">
        <div className={styles.presenceThumb}>
          {thumbUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={thumbUrl} alt={primaryActivity.name} className={styles.presenceImg} />
          ) : primaryActivity.type === 2 ? (
            <Music size={14} className={styles.presenceIconSpotify} aria-hidden="true" />
          ) : primaryActivity.type === 1 ? (
            <Radio size={14} className={styles.presenceIconGold} aria-hidden="true" />
          ) : primaryActivity.type === 3 ? (
            <Tv size={14} className={styles.presenceIconGold} aria-hidden="true" />
          ) : primaryActivity.type === 4 ? (
            <Sparkles size={14} className={styles.presenceIconGold} aria-hidden="true" />
          ) : (
            <Gamepad2 size={14} className={styles.presenceIconGold} aria-hidden="true" />
          )}
        </div>
        <div className={styles.presenceText}>
          <span className={styles.presenceLabel}>{verb}</span>
          <span className={styles.presenceValue}>{detail}</span>
        </div>
      </div>
    );
  }

  // Graceful compact status line when online/idle/dnd/offline with no active game or Spotify
  return (
    <div className={styles.presencePill} aria-live="polite">
      <span
        className={styles.presenceDotInline}
        data-status={state}
        aria-hidden="true"
      />
      <div className={styles.presenceText}>
        <span className={styles.presenceLabel}>Discord</span>
        <span className={styles.presenceValue}>
          {isLoading ? '…' : state === 'offline' ? t.discordOfflineLabel : statusLabel}
        </span>
      </div>
    </div>
  );
}
