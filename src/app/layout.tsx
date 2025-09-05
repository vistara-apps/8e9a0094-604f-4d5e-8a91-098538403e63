import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'KnowYourRightsAI - Your Pocket Legal Advisor',
  description: 'Your pocket legal advisor for critical moments. Get state-specific legal rights and scripts for interactions with law enforcement.',
  keywords: ['legal rights', 'police interactions', 'constitutional rights', 'law enforcement', 'legal advice'],
  authors: [{ name: 'KnowYourRightsAI Team' }],
  openGraph: {
    title: 'KnowYourRightsAI - Your Pocket Legal Advisor',
    description: 'Your pocket legal advisor for critical moments.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KnowYourRightsAI - Your Pocket Legal Advisor',
    description: 'Your pocket legal advisor for critical moments.',
  },
  // Farcaster Frame metadata
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image/welcome`,
    'fc:frame:button:1': 'Get Started',
    'fc:frame:button:2': 'Learn More',
    'fc:frame:post_url': `${process.env.NEXT_PUBLIC_APP_URL}/api/frame`,
    'fc:frame:input:text': 'Enter your state (e.g., California)',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-bg">
          {children}
        </div>
      </body>
    </html>
  );
}
