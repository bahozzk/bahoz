export type Locale = 'en' | 'tr' | 'fr';

export type TabId = 'about' | 'projects' | 'support' | 'contact';

export type SocialPlatform =
  | 'github'
  | 'instagram'
  | 'x'
  | 'discord'
  | 'youtube'
  | 'spotify';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  href: string;
  handle: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  href: string;
  iconUrl: string;
  roleKey: 'wgtfRole' | 'ivymcRole';
  descriptionKey: 'wgtfDesc' | 'ivymcDesc';
  category: string;
}

export interface LanguageQualification {
  id: 'en' | 'fr';
  code: 'en' | 'fr';
  labelKey: 'englishLang' | 'frenchLang';
  level: string;
}

export interface LanyardSpotify {
  track_id: string;
  timestamps: { start: number; end: number };
  song: string;
  artist: string;
  album_art_url: string | null;
  album: string;
}

export interface LanyardActivity {
  id: string;
  name: string;
  type: number;
  state?: string;
  details?: string;
  application_id?: string;
  assets?: {
    large_image?: string;
    large_text?: string;
    small_image?: string;
    small_text?: string;
  };
}

export interface LanyardUser {
  id: string;
  username: string;
  global_name?: string | null;
  avatar: string | null;
  discriminator?: string;
}

export interface LanyardData {
  discord_user: LanyardUser;
  discord_status: 'online' | 'idle' | 'dnd' | 'offline';
  active_on_discord_desktop?: boolean;
  active_on_discord_mobile?: boolean;
  active_on_discord_web?: boolean;
  listening_to_spotify?: boolean;
  spotify: LanyardSpotify | null;
  activities: LanyardActivity[];
}

export interface PaymentIntentErrorResponse {
  errorCode: 'method_not_allowed' | 'service_unavailable' | 'invalid_amount' | 'payment_init_failed';
  message: string;
}
