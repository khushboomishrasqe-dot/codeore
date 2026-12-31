import type { Metadata } from 'next';
import '@fontsource-variable/manrope/wght.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import './globals.css';

import './studio.css';
import './horizon.css';
import './recording.css';
import { Header } from '../components/chrome';
import { Footer } from '../components/layout';
import { brand } from '../lib/content';
import { channels, indexable, siteUrl } from '../lib/settings';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: brand.name + ' — Creative Technology Studio', template: '%s | CodeOren' },
  description: brand.description,
  robots: { index: indexable, follow: indexable },
  icons: { icon: '/icon.svg' },
  openGraph: { siteName: brand.name, type: 'website', title: brand.name + ' — ' + brand.tagline, description: brand.description, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const data = {
    '@context': 'https://schema.org', '@type': 'Organization', name: brand.name, url: siteUrl,
    description: brand.description, logo: siteUrl + '/icon.svg',
    founder: { '@type': 'Person', name: brand.founder },
    address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
    sameAs: [channels.instagram, channels.linkedin].filter(Boolean),
    ...(channels.email ? { email: channels.email } : {}),
  };
  return <html lang="en" id="top"><body>
    <Header/><main id="main" tabIndex={-1}>{children}</main><Footer/>{channels.whatsapp&&<a href={channels.whatsapp} className="wa31" target="_blank" rel="noopener noreferrer">☏ WhatsApp</a>}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}/>
  </body></html>;
}



