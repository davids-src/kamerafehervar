import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { CookieBanner } from '@/components/CookieBanner';
import { GA_MEASUREMENT_ID } from '@/lib/gtag';
import { SITE_URL } from '@/lib/routes';

const fontDisplay = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const fontBody = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kamerarendszer Székesfehérváron | Kamera Fehérvár',
  description:
    'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron. Családi ház, nyaraló, üzlet és telephely.',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/kamerafehervar_logo_new_new.png' }],
    shortcut: '/kamerafehervar_logo_new_new.png',
    apple: '/kamerafehervar_logo_new_new.png',
  },
  openGraph: {
    type: 'website',
    locale: 'hu_HU',
    siteName: 'Kamera Fehérvár',
    title: 'Kamerarendszer Székesfehérváron | Kamera Fehérvár',
    description:
      'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron. Családi ház, nyaraló, üzlet és telephely.',
    url: SITE_URL,
    images: [{ url: `${SITE_URL}/kamerafehervar_logo_new_new.png` }],
  },
  robots: { index: true, follow: true },
};

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: 'Kamera Fehérvár – SIROTECH Kft.',
    description:
      'Kamerarendszer tervezés, telepítés, bővítés és javítás Székesfehérváron és Fejér vármegyében.',
    telephone: '+36702735532',
    email: 'fehervar@sirotech.hu',
    url: SITE_URL,
    image: `${SITE_URL}/kamerafehervar_logo_new_new.png`,
    priceRange: '$$',
    areaServed: [
      { '@type': 'City', name: 'Székesfehérvár' },
      { '@type': 'AdministrativeArea', name: 'Fejér vármegye' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lövölde utca 24. 4/15.',
      addressLocality: 'Székesfehérvár',
      postalCode: '8000',
      addressCountry: 'HU',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/#service`,
    name: 'Kamerarendszer tervezés, telepítés és javítás',
    serviceType: 'Kamerarendszer telepítés és karbantartás',
    description:
      'Kamerarendszer tervezés, fix díjas telepítés, bővítés és hibafeltárás családi házakhoz, nyaralókhoz, üzletekhez és telephelyekhez Székesfehérváron és Fejér vármegyében.',
    areaServed: [
      { '@type': 'City', name: 'Székesfehérvár' },
      { '@type': 'AdministrativeArea', name: 'Fejér vármegye' },
    ],
    provider: {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#localbusiness`,
      name: 'Kamera Fehérvár – SIROTECH Kft.',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'SIROTECH Kft. (Kamera Fehérvár)',
    legalName: 'SIROTECH Informatikai és Biztonságtechnikai Kft.',
    vatID: '33056151-2-07',
    url: SITE_URL,
    logo: `${SITE_URL}/kamerafehervar_logo_new_new.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+36702735532',
      contactType: 'customer service',
      areaServed: 'HU',
      availableLanguage: 'Hungarian',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: 'Kamera Fehérvár',
    description: 'Kamerarendszer Székesfehérváron',
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaReady = GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX';

  return (
    <html lang="hu" className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}>
      <head>
        <Script id="consent-mode" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'analytics_storage': 'denied',
              'ad_storage': 'denied',
              'wait_for_update': 500
            });
          `}
        </Script>
        {gaReady && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-setup" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}', {
                  page_path: window.location.pathname,
                  anonymize_ip: true
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body className="font-body bg-bg text-ink antialiased">
        {children}
        <CookieBanner />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
