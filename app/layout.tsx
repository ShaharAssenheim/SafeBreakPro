import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '../contexts/LanguageContext';

export const metadata: Metadata = {
  title: 'SafeBreak Pro — Car Emergency Escape Tool | Window Breaker & Seatbelt Cutter',
  description:
    'The #1 compact car safety tool. Breaks windows and cuts seatbelts in emergencies. Trusted by 50,000+ drivers. Ships free. 30-day guarantee.',
  keywords: [
    'car emergency tool',
    'window breaker',
    'seatbelt cutter',
    'car safety',
    'emergency escape',
    'rescue tool',
    'כלי חירום לרכב',
    'מנפץ חלונות',
    'חותך חגורת בטיחות',
  ],
  openGraph: {
    title: 'SafeBreak Pro — Escape Any Car Emergency in Seconds',
    description: 'Compact. Powerful. Life-saving. Break windows, cut seatbelts, escape emergencies.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Rubik:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Grain film texture overlay — adds tactile depth */}
        <div className="grain-overlay" aria-hidden="true" />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
