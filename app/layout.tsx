/**
 * Root Layout — Tüm sayfalara uygulanan ana layout.
 * SEO meta etiketleri, OpenGraph verileri ve temel HTML yapısı burada tanımlanır.
 */
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

// Inter — body metni için
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Poppins — başlıklar ve vurgular için
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

// ─── SEO & Meta Verileri ──────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'), // ← kendi domain'inle değiştir
  title: {
    default: 'Alex Demir | Frontend Developer',
    template: '%s | Alex Demir',
  },
  description:
    'Frontend Developer olarak React, Next.js ve modern web teknolojileriyle kullanıcı deneyimini ön plana alan projeler geliştiriyorum.',
  keywords: [
    'Frontend Developer',
    'React',
    'Next.js',
    'TypeScript',
    'TailwindCSS',
    'Web Developer',
    'UI/UX',
    'Portfolyo',
  ],
  authors: [{ name: 'Alex Demir', url: 'https://your-domain.com' }],
  creator: 'Alex Demir',
  // ─── Open Graph ─────────────────────────────────────────────────────────────
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://your-domain.com',
    siteName: 'Alex Demir Portfolio',
    title: 'Alex Demir | Frontend Developer',
    description:
      'React, Next.js ve modern web teknolojileriyle projeler geliştiren Frontend Developer.',
    images: [
      {
        url: '/og-image.png', // public/og-image.png dosyasını kendi görselinle değiştir
        width: 1200,
        height: 630,
        alt: 'Alex Demir - Frontend Developer Portfolyo',
      },
    ],
  },
  // ─── Twitter Card ────────────────────────────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'Alex Demir | Frontend Developer',
    description:
      'React, Next.js ve modern web teknolojileriyle projeler geliştiren Frontend Developer.',
    images: ['/og-image.png'],
    creator: '@twitter_kullanicin', // ← değiştir
  },
  // ─── Robots & Canonical ──────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // ─── Favicon ─────────────────────────────────────────────────────────────────
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// ─── Root Layout Bileşeni ────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${poppins.variable} dark scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="bg-dark text-light font-sans antialiased">
        {/* Skip to main content — erişilebilirlik */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50
                     focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded-lg
                     focus:font-semibold focus:outline-none"
        >
          İçeriğe Geç
        </a>
        {children}
      </body>
    </html>
  );
}
