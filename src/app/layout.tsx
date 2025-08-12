'use client';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TransVoz - Transcrição de Áudio com IA',
  description: 'Transcreva áudios longos com separação automática de falantes usando inteligência artificial',
  keywords: ['transcrição', 'áudio', 'IA', 'falantes', 'diarização'],
  authors: [{ name: 'TransVoz Team' }],
  creator: 'TransVoz',
  metadataBase: new URL('https://transvoz.com'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://transvoz.com',
    title: 'TransVoz - Transcrição de Áudio com IA',
    description: 'Transcreva áudios longos com separação automática de falantes usando inteligência artificial',
    siteName: 'TransVoz',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TransVoz - Transcrição de Áudio com IA',
    description: 'Transcreva áudios longos com separação automática de falantes usando inteligência artificial',
  },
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
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
