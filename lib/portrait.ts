// ============================================================================
// lib/portrait.ts
// Tạo ảnh chân dung procedural bằng SVG (phong cách ảnh thẻ công an cũ).
// Deterministic theo photoSeed, không dùng ảnh người thật, không load external.
// ============================================================================

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generatePortrait(seed: number, gender: 'male' | 'female'): string {
  const rand = mulberry32(seed);

  const faceRx = gender === 'male' ? 40 + rand() * 5 : 37 + rand() * 5;
  const faceRy = 50 + rand() * 6;
  const eyeY = 102 + (rand() - 0.5) * 6;
  const eyeOffset = 14 + rand() * 4;
  const mouthCurve = (rand() - 0.5) * 8;
  const hasGlasses = seed % 5 === 0;
  const hairStyle = Math.floor(rand() * 3);

  const hairPath =
    gender === 'female'
      ? hairStyle === 0
        ? `M 54 110 Q 52 46 100 44 Q 148 46 146 110 L 152 168 L 136 168 L 136 115 Q 100 85 64 115 L 64 168 L 48 168 Z`
        : `M 56 105 Q 55 46 100 44 Q 145 46 144 105 Q 120 75 100 78 Q 80 75 56 105 Z`
      : hairStyle === 0
      ? `M 58 98 Q 58 48 100 46 Q 142 48 142 98 Q 125 68 100 70 Q 75 68 58 98 Z`
      : `M 60 95 Q 60 52 100 50 Q 140 52 140 95 Q 120 74 100 74 Q 80 74 60 95 Z`;

  const svg = `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="g${seed}">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <radialGradient id="bg${seed}" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#8a867c"/>
      <stop offset="100%" stop-color="#48453f"/>
    </radialGradient>
  </defs>
  <rect width="200" height="240" fill="url(#bg${seed})"/>
  <path d="M 30 240 Q 45 178 100 176 Q 155 178 170 240 Z" fill="#2d2d32"/>
  <rect x="84" y="152" width="32" height="30" rx="6" fill="#b7ab94"/>
  <ellipse cx="100" cy="112" rx="${faceRx.toFixed(1)}" ry="${faceRy.toFixed(1)}" fill="#c8bca4"/>
  <path d="${hairPath}" fill="#1f1e1c"/>
  <circle cx="${(100 - eyeOffset).toFixed(1)}" cy="${eyeY.toFixed(1)}" r="3.6" fill="#181818"/>
  <circle cx="${(100 + eyeOffset).toFixed(1)}" cy="${eyeY.toFixed(1)}" r="3.6" fill="#181818"/>
  ${
    hasGlasses
      ? `<rect x="${(100 - eyeOffset - 10).toFixed(1)}" y="${(eyeY - 8).toFixed(1)}" width="20" height="15" rx="3" fill="none" stroke="#181818" stroke-width="2"/>
         <rect x="${(100 + eyeOffset - 10).toFixed(1)}" y="${(eyeY - 8).toFixed(1)}" width="20" height="15" rx="3" fill="none" stroke="#181818" stroke-width="2"/>
         <line x1="${(100 - eyeOffset + 10).toFixed(1)}" y1="${eyeY.toFixed(1)}" x2="${(100 + eyeOffset - 10).toFixed(1)}" y2="${eyeY.toFixed(1)}" stroke="#181818" stroke-width="2"/>`
      : ''
  }
  <path d="M 100 ${(eyeY + 8).toFixed(1)} Q 97 ${(eyeY + 20).toFixed(1)} 102 ${(eyeY + 24).toFixed(1)}" stroke="#7d705d" stroke-width="1.8" fill="none"/>
  <path d="M 88 ${(eyeY + 36).toFixed(1)} Q 100 ${(eyeY + 36 + mouthCurve).toFixed(1)} 112 ${(eyeY + 36).toFixed(1)}" stroke="#5c4f41" stroke-width="2" fill="none"/>
  <rect width="200" height="240" filter="url(#g${seed})" opacity="0.18"/>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
