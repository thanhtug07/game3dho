// ============================================================================
// app/opengraph-image.tsx
// OG Image động 1200x630 cho Facebook / Twitter / Zalo.
// ============================================================================

import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'HỒ SƠ BÓNG ĐÊM — Game kinh dị tâm lý 16+';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0A0A0F',
          color: '#E8DCC4',
          fontFamily: 'serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 40,
            right: 48,
            backgroundColor: '#8B0000',
            color: '#FFFFFF',
            padding: '8px 18px',
            borderRadius: 6,
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          16+
        </div>
        <div style={{ fontSize: 68, letterSpacing: '0.18em', fontWeight: 700 }}>
          HỒ SƠ BÓNG ĐÊM
        </div>
        <div style={{ marginTop: 20, fontSize: 28, color: '#C9B896' }}>
          Game kinh dị tâm lý — 16+
        </div>
      </div>
    ),
    { ...size },
  );
}
