import type { Metadata } from 'next';
import { Alatsi, Instrument_Sans, Red_Hat_Mono } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/components/StoreProvider';
import { MiniCartDrawer } from '@/components/MiniCartDrawer';
import { GameIntroModal } from '@/components/GameIntroModal';
import { ToastContainer } from '@/components/ToastContainer';

const alatsi = Alatsi({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-alatsi',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const redHatMono = Red_Hat_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-red-hat-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vektor — Spatial Audio, Wearables & Smart Desk Hardware',
  description:
    'Precision spatial audio, wearables, and smart desk hardware by Vektor Electronics — featuring an interactive memory card game checkout discount challenge.',
  openGraph: {
    title: 'Vektor — Spatial Audio, Wearables & Smart Desk Hardware',
    description:
      'Precision spatial audio, wearables, and smart desk hardware by Vektor Electronics.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vektor — Spatial Audio, Wearables & Smart Desk Hardware',
    description:
      'Precision spatial audio, wearables, and smart desk hardware by Vektor Electronics.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${alatsi.variable} ${instrumentSans.variable} ${redHatMono.variable}`}
    >
      <body className="min-h-screen bg-white text-[#171827] antialiased" suppressHydrationWarning>
        <StoreProvider>
          {children}
          <MiniCartDrawer />
          <GameIntroModal />
          <ToastContainer />
        </StoreProvider>
      </body>
    </html>
  );
}
