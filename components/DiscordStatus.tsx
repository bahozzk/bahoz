import { Gamepad2, Music, Radio, Tv } from 'lucide-react';
import type { LanyardActivity, LanyardData } from '../types';
import { useLanguage } from '../lib/LanguageContext';
import styles from '../styles/Layout.module.css';

interface DiscordStatusProps {
  status: LanyardData | null;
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

export function getPrimaryActivity(status: LanyardData | null): LanyardActivity | null {
  const activities = status?.activities ?? [];
  return activities.find((a) => a.type !== 4) ?? null;
}

export function hasDiscordActivity(status: LanyardData | null): boolean {
  if (!status) return false;
  if (status.listening_to_spotify && status.spotify) return true;
  return Boolean(getPrimaryActivity(status));
}

export function DiscordStatus({ status }: DiscordStatusProps) {
  const { t } = useLanguage();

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

  const primaryActivity = getPrimaryActivity(status);
  if (!primaryActivity) {
    return null;
  }

  const verb =
    primaryActivity.type === 2
      ? t.discordListeningTo
      : primaryActivity.type === 1
      ? t.discordStreaming
      : primaryActivity.type === 3
      ? t.discordWatching
      : primaryActivity.type === 5
      ? t.discordCompeting
      : t.discordPlaying;

  const thumbUrl = getActivityImageUrl(primaryActivity);
  const detail = [primaryActivity.name, primaryActivity.details]
    .filter(Boolean)
    .join(' — ');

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
