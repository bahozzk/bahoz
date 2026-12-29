import type { AppProps } from 'next/app';
import { Poppins } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import Head from 'next/head';
import { LanguageProvider } from '../lib/LanguageContext';
import '../styles/tokens.css';
import '../styles/globals.css';

const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-poppins',
  display: 'swap',
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <LanguageProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </Head>
      <div className={`${poppins.variable} ${poppins.className}`}>
        <Component {...pageProps} />
      </div>
      <Analytics />
    </LanguageProvider>
  );
}
