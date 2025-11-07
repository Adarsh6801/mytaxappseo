import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'MyTaxApp - Simple Tax Filing & Advice',
    template: '%s | MyTaxApp', // For child pages: e.g., "About | MyTaxApp"
  },
  description: 'Streamline your taxes with MyTaxApp. Get expert advice, file returns easily, and optimize for deductions.',
  keywords: 'tax filing, tax advice, IRS, deductions, refunds',
  openGraph: {
    title: 'MyTaxApp - Simple Tax Filing & Advice',
    description: 'Streamline your taxes with MyTaxApp.',
    url: 'https://mytaxappseo.com', // Replace with your domain
    siteName: 'MyTaxApp',
    images: [
      {
        url: 'https://mytaxappseo.com/og-image.jpg', // Add an Open Graph image later
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyTaxApp - Simple Tax Filing & Advice',
    description: 'Streamline your taxes with MyTaxApp.',
    images: ['https://mytaxappseo.com/og-image.jpg'],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}