import { Playfair_Display, Rubik, Plus_Jakarta_Sans } from 'next/font/google';
import './style.css';
import './animations.css';
import { SITE, GLOBAL_KEYWORDS, SCHEMA_ORG_JSON } from '@/lib/siteData';
import SiteShell from '@/components/SiteShell';

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap'
});

const rubik = Rubik({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-rubik',
  display: 'swap'
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap'
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e3824'
};

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:8124'),
  title: {
    default: 'Altınçınar Eğitim Kurumları | Keçiören Subayevleri · 1–8. Sınıf & LGS',
    template: '%s | Altınçınar Eğitim Kurumları'
  },
  description:
    'Ankara Keçiören Subayevleri Altınçınar Eğitim Kurumları — 1’den 8. sınıfa İlkokul, Ortaokul, LGS 2027 Hazırlık, Birebir Özel Ders, Butik Sınıf Grupları, HTS & Deneme Sınavları, Yemek ve Hostesli Servis. 5,0★ Google puanı (33 yorum). Tel: 0501 226 21 25',
  keywords: GLOBAL_KEYWORDS,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/assets/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', rel: 'shortcut icon' }
    ],
    apple: [{ url: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }]
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: SITE.name,
    title: 'Altınçınar Eğitim Kurumları | Keçiören Subayevleri · 1–8. Sınıf & LGS',
    description:
      'Ankara Keçiören Subayevleri’nde 1–8. sınıf İlkokul, Ortaokul, LGS Hazırlık, Özel Ders, Butik Gruplar, Yemek ve Servis. Google 5,0★ (33 yorum). Tel: 0501 226 21 25',
    images: [
      {
        url: '/assets/og-banner.png',
        width: 1200,
        height: 630,
        alt: 'Altınçınar Eğitim Kurumları — Keçiören Subayevleri'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Altınçınar Eğitim Kurumları | Keçiören Subayevleri · 1–8. Sınıf & LGS',
    description:
      '1–8. sınıf İlkokul, Ortaokul, LGS 2027 Hazırlık, Özel Ders, Etüt, Yemek ve Servis. 5,0★ Google puanı. Tel: 0501 226 21 25',
    images: ['/assets/og-banner.png']
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${playfair.variable} ${rubik.variable} ${jakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_ORG_JSON) }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
