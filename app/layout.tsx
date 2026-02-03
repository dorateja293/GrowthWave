import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GrowthWave – Building Digital Foundations for Growth',
  description:
    'GrowthWave designs modern, reliable websites for education institutions and businesses—built for trust, visibility, and growth. Clear pricing and direct communication.',
  keywords: [
    'website design',
    'school website',
    'college website',
    'education website',
    'business website',
    'coaching center website',
    'web development India',
    'digital agency'
  ],
  authors: [{ name: 'GrowthWave' }],
  openGraph: {
    title: 'GrowthWave – Building Digital Foundations for Growth',
    description:
      'Modern, reliable websites for education institutions and businesses. Clear pricing and direct communication.',
    type: 'website',
    locale: 'en_IN'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrowthWave – Building Digital Foundations for Growth',
    description:
      'Modern, reliable websites for education institutions and businesses. Clear pricing and direct communication.'
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#0B0B0B] text-[#CFCFCF] antialiased selection:bg-[#B4F000] selection:text-[#0B0B0B]">
        {children}
      </body>
    </html>
  );
}


