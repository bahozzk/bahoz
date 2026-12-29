export const MIN_DONATION_EUR = 1;
export const MAX_DONATION_EUR = 500;
export const PRESET_DONATIONS_EUR = [5, 10, 20] as const;

export function parseDonationAmount(raw: unknown): number | null {
  if (typeof raw === 'number') {
    if (!Number.isFinite(raw) || !Number.isInteger(raw)) return null;
    if (raw < MIN_DONATION_EUR || raw > MAX_DONATION_EUR) return null;
    return raw;
  }

  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!/^\d+$/.test(trimmed)) return null;
    const parsed = Number(trimmed);
    if (!Number.isSafeInteger(parsed)) return null;
    if (parsed < MIN_DONATION_EUR || parsed > MAX_DONATION_EUR) return null;
    return parsed;
  }

  return null;
}
