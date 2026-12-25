// ============================================================================
// lib/utils/proceduralTextures.ts
// Tạo texture bằng code (Canvas 2D) — KHÔNG load ảnh ngoài (theo yêu cầu GĐ 1).
// Chỉ chạy trên client (trong component 'use client'), vì dùng document/canvas.
// Các hàm này được gọi từ Ground / Walls / Props (đều nằm trong scene được
// import động ssr:false), nên không bao giờ chạy lúc server-render.
// ============================================================================

import * as THREE from 'three';

/** Tạo canvas 2D với kích thước vuông @size. */
function createCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

/** Giới hạn giá trị pixel vào [0, 255]. */
function clampChannel(v: number): number {
  return Math.max(0, Math.min(255, v));
}

/**
 * Thêm nhiễu ngẫu nhiên nhẹ vào từng pixel (±percent độ sáng).
 * Giúp bề mặt thủ công (gạch, vôi, gỗ) trông tự nhiên hơn, bớt "sạch" giả tạo.
 */
function addNoise(ctx: CanvasRenderingContext2D, size: number, percent: number): void {
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const noise = (Math.random() - 0.5) * 2 * percent; // -percent .. +percent
    d[i] = clampChannel(d[i] + d[i] * noise);
    d[i + 1] = clampChannel(d[i + 1] + d[i + 1] * noise);
    d[i + 2] = clampChannel(d[i + 2] + d[i + 2] * noise);
  }
  ctx.putImageData(img, 0, 0);
}

/**
 * Fallback an toàn khi chạy ngoài browser (không có document).
 * Chỉ để tránh crash nếu lỡ gọi lúc SSR; scene thật luôn chạy ở client.
 * Trả về CanvasTexture với ảnh 1×1 trống (không dùng để hiển thị).
 */
function fallbackTexture(): THREE.CanvasTexture {
  const placeholder = { width: 1, height: 1 } as unknown as HTMLCanvasElement;
  return new THREE.CanvasTexture(placeholder);
}

// ----------------------------------------------------------------------------
// 1. GẠCH BÁT TRÀNG — nền gạch đỏ sẫm, mạch vữa đen, xoay xen kẽ từng hàng.
// ----------------------------------------------------------------------------
export function createBrickTexture(size = 512): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();

  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  // Nền vữa đen
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, size, size);

  const brickW = 40; // rộng gạch (px trên texture)
  const brickH = 20; // cao gạch
  const mortar = 2; // độ dày mạch vữa (px)
  const brickColor = '#7a2e26'; // gạch đỏ sẫm (bát tràng)

  let row = 0;
  for (let y = 0; y < size; y += brickH) {
    // Mỗi hàng lệch nửa viên để tạo kiểu xếp chéo (running bond)
    const offset = row % 2 === 0 ? 0 : brickW / 2;
    for (let x = -brickW; x < size; x += brickW) {
      const bx = x + offset + mortar;
      const by = y + mortar;
      ctx.fillStyle = brickColor;
      ctx.fillRect(bx, by, brickW - mortar * 2, brickH - mortar * 2);
    }
    row++;
  }

  // Nhiễu nhẹ ±10%
  addNoise(ctx, size, 0.1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ----------------------------------------------------------------------------
// 2. TƯỜNG VÔI VÀNG Ố — nền vàng, nhiều vệt ố loang lổ (radialGradient).
// ----------------------------------------------------------------------------
export function createPlasterTexture(size = 512): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();

  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  // Nền vôi vàng
  ctx.fillStyle = '#c9b896';
  ctx.fillRect(0, 0, size, size);

  // 8–12 vệt ố loang lổ (alpha thấp, tối dần về rìa)
  const stains = 8 + Math.floor(Math.random() * 5);
  for (let i = 0; i < stains; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 30 + Math.random() * 80;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(90, 70, 40, 0.18)');
    g.addColorStop(1, 'rgba(90, 70, 40, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  addNoise(ctx, size, 0.06);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ----------------------------------------------------------------------------
// 3. GỖ LIM — nền nâu sẫm, vân gỗ cong (bezier), dùng cho cửa & giếng.
// ----------------------------------------------------------------------------
export function createWoodTexture(size = 256): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();

  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  // Nền gỗ nâu sẫm
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(0, 0, size, size);

  // 10–15 đường vân gỗ cong
  const grains = 10 + Math.floor(Math.random() * 6);
  for (let i = 0; i < grains; i++) {
    const y = Math.random() * size;
    ctx.strokeStyle = 'rgba(20, 12, 6, 0.5)';
    ctx.lineWidth = 1 + Math.random() * 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      size * 0.3,
      y + (Math.random() - 0.5) * 20,
      size * 0.7,
      y + (Math.random() - 0.5) * 20,
      size,
      y + (Math.random() - 0.5) * 10,
    );
    ctx.stroke();
  }

  addNoise(ctx, size, 0.08);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// SỬA Ở GĐ 2: Thêm texture ngói âm dương, chiếu cói, kính mờ
/**
 * Texture ngói âm dương (hình vảy cá).
 */
export function createRoofTileTexture(repeatX = 4, repeatY = 4): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#3a221d';
  ctx.fillRect(0, 0, size, size);

  const cols = 8;
  const rows = 8;
  const w = size / cols;
  const h = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * w + (r % 2 === 0 ? 0 : w * 0.5);
      const y = r * h;
      ctx.fillStyle = (r + c) % 2 === 0 ? '#4a2b24' : '#351f1a';
      ctx.beginPath();
      ctx.arc(x, y, w * 0.55, 0, Math.PI, false);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Texture chiếu cói (sọc ngang vàng nâu).
 */
export function createMatTexture(repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#b69b67';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(92, 70, 36, 0.35)' : 'rgba(210, 185, 130, 0.25)';
    ctx.fillRect(0, y, size, 3);
  }
  for (let x = 0; x < size; x += 32) {
    ctx.fillStyle = 'rgba(70, 50, 25, 0.2)';
    ctx.fillRect(x, 0, 2, size);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Texture kính mờ (xanh đen, có vệt mờ).
 */
export function createWindowTexture(): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#0f1a24');
  grad.addColorStop(0.5, '#1a2a38');
  grad.addColorStop(1, '#0b1219');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(180, 210, 230, ${0.03 + Math.random() * 0.06})`;
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, 12 + Math.random() * 25, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// SỬA Ở PROMPT 5: Normal map procedural (Sobel filter) + texture đường đất & ruộng lúa
export function createNormalMapFromCanvas(
  sourceCanvas: HTMLCanvasElement,
  strength = 2.0,
): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;
  const srcCtx = sourceCanvas.getContext('2d');
  if (!srcCtx) return fallbackTexture();
  const srcData = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = createCanvas(w);
  const outCtx = outCanvas.getContext('2d')!;
  const outImg = outCtx.createImageData(w, h);
  const out = outImg.data;

  const lum = (x: number, y: number) => {
    const cx = (x + w) % w;
    const cy = (y + h) % h;
    const idx = (cy * w + cx) * 4;
    return (srcData[idx] * 0.299 + srcData[idx + 1] * 0.587 + srcData[idx + 2] * 0.114) / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = lum(x - 1, y - 1);
      const t = lum(x, y - 1);
      const tr = lum(x + 1, y - 1);
      const l = lum(x - 1, y);
      const r = lum(x + 1, y);
      const bl = lum(x - 1, y + 1);
      const b = lum(x, y + 1);
      const br = lum(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * strength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * strength;
      const dz = 1.0;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * w + x) * 4;
      out[idx] = Math.floor(((-dx / len) * 0.5 + 0.5) * 255);
      out[idx + 1] = Math.floor(((-dy / len) * 0.5 + 0.5) * 255);
      out[idx + 2] = Math.floor(((dz / len) * 0.5 + 0.5) * 255);
      out[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  const tex = new THREE.CanvasTexture(outCanvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

export function createDirtRoadTexture(repeatX = 2, repeatY = 20): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
} {
  if (typeof document === 'undefined') {
    return { map: fallbackTexture(), normalMap: fallbackTexture() };
  }
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#3a2a1f';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 600; i++) {
    ctx.fillStyle =
      Math.random() > 0.5 ? 'rgba(25, 18, 12, 0.35)' : 'rgba(85, 65, 48, 0.25)';
    ctx.beginPath();
    ctx.arc(Math.random() * size, Math.random() * size, 1 + Math.random() * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.needsUpdate = true;

  const normalMap = createNormalMapFromCanvas(canvas, 2.5);
  normalMap.repeat.set(repeatX, repeatY);
  return { map, normalMap };
}

export function createRiceFieldTexture(repeatX = 20, repeatY = 40): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
} {
  if (typeof document === 'undefined') {
    return { map: fallbackTexture(), normalMap: fallbackTexture() };
  }
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1b2618';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? 'rgba(15, 22, 14, 0.45)' : 'rgba(46, 68, 38, 0.35)';
    ctx.fillRect(0, y, size, 4);
  }

  const map = new THREE.CanvasTexture(canvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.needsUpdate = true;

  const normalMap = createNormalMapFromCanvas(canvas, 1.8);
  normalMap.repeat.set(repeatX, repeatY);
  return { map, normalMap };
}
