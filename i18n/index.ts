import type { Locale } from '../types';
import { en } from './en';
import { tr } from './tr';
import { fr } from './fr';

export interface TranslationSchema {
  // Meta & Navigation
  metaDescription: string;
  navLabel: string;
  tabAbout: string;
  tabProjects: string;
  tabSupport: string;
  tabContact: string;

  // Sidebar
  showContacts: string;
  hideContacts: string;
  heroRole: string;
  heroBio: string;
  emailLabel: string;
  socialsLabel: string;
  languageLabel: string;

  // Discord / Lanyard Presence
  discordStatusOnline: string;
  discordStatusIdle: string;
  discordStatusDnd: string;
  discordStatusOffline: string;
  discordPlaying: string;
  discordListeningTo: string;
  discordStreaming: string;
  discordWatching: string;
  discordCompeting: string;
  discordActiveIn: string;
  discordOfflineLabel: string;
  discordBy: string;

  // About Tab
  aboutTitle: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  whatIDoTitle: string;
  focusWebTitle: string;
  focusWebDesc: string;
  focusAppsTitle: string;
  focusAppsDesc: string;
  qualificationsTitle: string;
  englishLang: string;
  frenchLang: string;

  // Projects Tab
  projectsTitle: string;
  projectsSubtitle: string;
  visitProject: string;
  wgtfRole: string;
  wgtfDesc: string;
  ivymcRole: string;
  ivymcDesc: string;

  // Support / Stripe Tab
  supportTitle: string;
  supportSubtitle: string;
  selectAmount: string;
  customAmount: string;
  customAmountPlaceholder: string;
  applyAmount: string;
  cancelCustom: string;
  invalidAmountError: string;
  stripeMissingKey: string;
  stripeServiceUnavailable: string;
  stripeInitFailed: string;
  stripePaymentDeclined: string;
  stripeNetworkError: string;
  payButton: string;
  processingPayment: string;
  stripeSecurityNote: string;
  paymentSuccessTitle: string;
  paymentSuccessDesc: string;
  paymentFailedTitle: string;
  paymentFailedDesc: string;
  paymentCanceledTitle: string;
  paymentCanceledDesc: string;
  makeAnotherDonation: string;

  // Contact Tab
  contactTitle: string;
  contactSubtitle: string;
  sendEmail: string;
  copyEmail: string;
  emailCopied: string;
  contactSocialsTitle: string;

  // Footer
  viewOnGithub: string;
  privacyPolicy: string;
  deleteAccount: string;
  layoutCredit: string;
  backToPortfolio: string;
}

export const LOCALES: ReadonlyArray<{ code: Locale; label: string }> = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export const dictionaries: Record<Locale, TranslationSchema> = {
  en,
  tr,
  fr,
};
