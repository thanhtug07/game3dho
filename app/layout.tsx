// ============================================================================
// app/layout.tsx
// Root layout: nạp font (Cinzel + Be Vietnam Pro qua next/font/google),
// metadata SEO / OpenGraph, viewport mobile, lang="vi", bọc GameStateProvider.
// ============================================================================

import type { Metadata, Viewport } from 'next';
import { Cinzel, Be_Vietnam_Pro } from 'next/font/google';
import { GameStateProvider } from '@/components/providers/GameStateProvider';
import { SITE_URL } from '@/lib/constants';
import './globals.css';

// Cinzel: font tiêu đề cổ điển (hỗ trợ latin-ext cho tiếng Việt)
const cinzel = Cinzel({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-cinzel',
  display: 'swap',
});

// Be Vietnam Pro: body tiếng Việt có dấu đầy đủ
const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-be-vietnam',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Hồ Sơ Bóng Đêm — Game kinh dị tâm lý',
  description:
    'Game 3D kinh dị tâm lý lấy cảm hứng từ các vụ án đã xét xử tại Việt Nam. Nhân vật và tình tiết hư cấu. Nội dung 16+.',
  keywords: ['game kinh dị', 'game 3d web', 'next.js', 'three.js'],
  openGraph: {
    title: 'Hồ Sơ Bóng Đêm',
    description:
      'Điều tra những vụ án chưa có lời giải — bằng chính nỗi sợ của bạn.',
    type: 'website',
    locale: 'vi_VN',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.ico' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0A0F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${cinzel.variable} ${beVietnam.variable}`}>
      <body className="bg-night font-body text-bone antialiased">
        <GameStateProvider>{children}</GameStateProvider>
      </body>
    </html>
  );
}
