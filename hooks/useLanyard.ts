import { useState, useEffect } from 'react';
import type { LanyardData } from '../types';

const POLL_INTERVAL_MS = 30_000;

interface UseLanyardResult {
  status: LanyardData | null;
  isLoading: boolean;
  isError: boolean;
}

export function useLanyard(discordId: string): UseLanyardResult {
  const [status, setStatus] = useState<LanyardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const fetchPresence = async () => {
      if (document.visibilityState === 'hidden') return;

      controller?.abort();
      controller = new AbortController();

      try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`, {
          signal: controller.signal,
          cache: 'no-store',
        });

        if (!res.ok) {
          throw new Error(`Lanyard HTTP ${res.status}`);
        }

        const payload = (await res.json()) as {
          success?: boolean;
          data?: LanyardData;
        };

        if (!active) return;

        if (payload.success && payload.data) {
          setStatus(payload.data);
          setIsError(false);
        } else {
          setIsError(true);
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (active) {
          setIsError(true);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void fetchPresence();
      }
    };

    void fetchPresence();
    intervalId = setInterval(() => {
      void fetchPresence();
    }, POLL_INTERVAL_MS);

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      active = false;
      controller?.abort();
      if (intervalId) clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [discordId]);

  return { status, isLoading, isError };
}

export function getDiscordAvatarUrl(
  status: LanyardData | null,
  fallbackUrl: string
): string {
  const user = status?.discord_user;
  if (!user) return fallbackUrl;

  if (user.avatar) {
    const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
    return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`;
  }

  // Discord default avatar index (works for both new and legacy usernames)
  try {
    const index =
      user.discriminator && user.discriminator !== '0'
        ? Number(user.discriminator) % 5
        : Number((BigInt(user.id) >> BigInt(22)) % BigInt(6));
    return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
  } catch {
    return fallbackUrl;
  }
}
