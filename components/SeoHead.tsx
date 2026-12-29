import Head from 'next/head';
import { profile } from '../data/profile';

interface SeoHeadProps {
  title?: string;
  description?: string;
  path?: string;
}

export function SeoHead({ title, description, path = '' }: SeoHeadProps) {
  const pageTitle = title ? `${title} | ${profile.handle}` : `${profile.name} (${profile.handle})`;
  const pageDescription =
    description ||
    'Bahoz (BahozzK) — Vibe coder & digital enthusiast crafting modern web experiences, applications, and creative digital solutions.';
  const canonicalUrl = `${profile.siteUrl.replace(/\/$/, '')}${path}`;
  const ogImageUrl = `${profile.siteUrl.replace(/\/$/, '')}${profile.ogImage}`;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="author" content={profile.name} />
      <meta name="application-name" content={profile.handle} />
      <meta name="apple-mobile-web-app-title" content={profile.handle} />
      <meta name="theme-color" content="#09090b" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={profile.handle} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImageUrl} />
    </Head>
  );
}
