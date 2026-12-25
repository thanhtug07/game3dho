// ============================================================================
// lib/utils/proceduralTextures.ts
// High-detail procedural PBR texture generator (Canvas 2D, deterministic seed).
// Generates albedo (sRGB), normal (Sobel), roughness, and alpha-cutout foliage
// maps without external image downloads. Safe for SSR (fallback 1x1 texture).
// ============================================================================

import * as THREE from 'three';

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function clampChannel(v: number): number {
  return Math.max(0, Math.min(255, v));
}

function fallbackTexture(): THREE.CanvasTexture {
  const placeholder = { width: 1, height: 1 } as unknown as HTMLCanvasElement;
  return new THREE.CanvasTexture(placeholder);
}

function configureTexture(
  tex: THREE.CanvasTexture,
  repeatX: number,
  repeatY: number,
  isColor: boolean,
): THREE.CanvasTexture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function addOrganicNoise(
  ctx: CanvasRenderingContext2D,
  size: number,
  percent: number,
  rand: () => number,
): void {
  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const noise = (rand() - 0.5) * 2 * percent;
    d[i] = clampChannel(d[i] + d[i] * noise);
    d[i + 1] = clampChannel(d[i + 1] + d[i + 1] * noise);
    d[i + 2] = clampChannel(d[i + 2] + d[i + 2] * noise);
  }
  ctx.putImageData(img, 0, 0);
}

function createRoughnessFromHeight(
  heightCanvas: HTMLCanvasElement,
  minRough = 0.55,
  maxRough = 0.96,
  invert = false,
): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const srcCtx = heightCanvas.getContext('2d');
  if (!srcCtx) return fallbackTexture();
  const src = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = createCanvas(w);
  const outCtx = outCanvas.getContext('2d')!;
  const outImg = outCtx.createImageData(w, h);
  const out = outImg.data;

  for (let i = 0; i < src.length; i += 4) {
    const lum = (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
    const t = invert ? 1 - lum : lum;
    const r = Math.floor(clampChannel((minRough + (maxRough - minRough) * t) * 255));
    out[i] = r;
    out[i + 1] = r;
    out[i + 2] = r;
    out[i + 3] = 255;
  }

  outCtx.putImageData(outImg, 0, 0);
  const tex = new THREE.CanvasTexture(outCanvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawMossStreaks(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  count: number,
  maxAlpha = 0.35,
  bottomWeighted = true,
) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size;
    const y = bottomWeighted ? size * (0.52 + rand() * 0.48) : rand() * size;
    const r = 16 + rand() * 64;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const alpha = 0.08 + rand() * maxAlpha;
    g.addColorStop(0, `rgba(28, 42, 22, ${alpha})`);
    g.addColorStop(0.6, `rgba(24, 34, 20, ${alpha * 0.5})`);
    g.addColorStop(1, 'rgba(20, 28, 16, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawWaterDrips(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  count: number,
) {
  for (let i = 0; i < count; i++) {
    const x = rand() * size;
    const yStart = rand() * size * 0.35;
    const len = size * (0.25 + rand() * 0.55);
    const width = 4 + rand() * 14;
    const grad = ctx.createLinearGradient(x, yStart, x, yStart + len);
    const alpha = 0.1 + rand() * 0.18;
    grad.addColorStop(0, `rgba(26, 22, 18, ${alpha})`);
    grad.addColorStop(0.7, `rgba(34, 30, 24, ${alpha * 0.65})`);
    grad.addColorStop(1, 'rgba(34, 30, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - width * 0.5, yStart, width, len);
  }
}

function drawCracks(
  ctx: CanvasRenderingContext2D,
  size: number,
  rand: () => number,
  count: number,
  color = 'rgba(22, 18, 15, 0.72)',
) {
  ctx.strokeStyle = color;
  for (let i = 0; i < count; i++) {
    let x = rand() * size;
    let y = rand() * size;
    ctx.lineWidth = 0.8 + rand() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const segments = 6 + Math.floor(rand() * 10);
    const baseAng = rand() * Math.PI * 2;
    for (let s = 0; s < segments; s++) {
      const ang = baseAng + (rand() - 0.5) * 1.1;
      const step = 10 + rand() * 24;
      x += Math.cos(ang) * step;
      y += Math.sin(ang) * step;
      ctx.lineTo(x, y);
      // Secondary branch
      if (rand() > 0.72) {
        const bx = x + Math.cos(ang + (rand() > 0.5 ? 0.65 : -0.65)) * (8 + rand() * 16);
        const by = y + Math.sin(ang + (rand() > 0.5 ? 0.65 : -0.65)) * (8 + rand() * 16);
        ctx.moveTo(x, y);
        ctx.lineTo(bx, by);
        ctx.moveTo(x, y);
      }
    }
    ctx.stroke();
  }
}

// ----------------------------------------------------------------------------
// Normal Map Generator (Sobel filter)
// ----------------------------------------------------------------------------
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
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// ----------------------------------------------------------------------------
// 1. WEATHERED BRICK PBR (Bat Trang courtyard & walls)
// ----------------------------------------------------------------------------
export function createBrickPBR(repeatX = 4, repeatY = 4, size = 512): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(101);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  // Mortar base
  ctx.fillStyle = '#25211d';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#181818';
  hctx.fillRect(0, 0, size, size);

  const brickW = 64;
  const brickH = 28;
  const mortar = 3;

  let row = 0;
  for (let y = 0; y < size; y += brickH) {
    const offset = row % 2 === 0 ? 0 : brickW / 2;
    for (let x = -brickW; x < size + brickW; x += brickW) {
      const bx = x + offset + mortar;
      const by = y + mortar;
      const bw = brickW - mortar * 2;
      const bh = brickH - mortar * 2;

      const r = 98 + Math.floor((rand() - 0.5) * 34);
      const g = 46 + Math.floor((rand() - 0.5) * 18);
      const b = 36 + Math.floor((rand() - 0.5) * 14);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(bx, by, bw, bh);

      // Subtle bevel highlight & shadow per brick
      ctx.fillStyle = 'rgba(255, 220, 190, 0.08)';
      ctx.fillRect(bx, by, bw, 2);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(bx, by + bh - 3, bw, 3);

      const hVal = 175 + Math.floor((rand() - 0.5) * 45);
      hctx.fillStyle = `rgb(${hVal}, ${hVal}, ${hVal})`;
      hctx.fillRect(bx, by, bw, bh);
    }
    row++;
  }

  // Moss & damp patches between bricks
  drawMossStreaks(ctx, size, rand, 18, 0.36, false);
  drawWaterDrips(ctx, size, rand, 12);
  addOrganicNoise(ctx, size, 0.12, rand);
  addOrganicNoise(hctx, size, 0.12, rand);

  const map = configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true);
  const normalMap = configureTexture(createNormalMapFromCanvas(heightCanvas, 3.0), repeatX, repeatY, false);
  const roughnessMap = configureTexture(createRoughnessFromHeight(heightCanvas, 0.72, 0.96, true), repeatX, repeatY, false);
  return { map, normalMap, roughnessMap };
}

export function createBrickTexture(size = 512): THREE.CanvasTexture {
  return createBrickPBR(4, 4, size).map;
}

// ----------------------------------------------------------------------------
// 2. AGED CONCRETE / LIME PLASTER PBR (stains, cracks, mildew, peeling)
// ----------------------------------------------------------------------------
export function createPlasterPBR(repeatX = 2, repeatY = 1, size = 512): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(202);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  // Weathered concrete-ochre plaster base
  ctx.fillStyle = '#8b8373';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#909090';
  hctx.fillRect(0, 0, size, size);

  // Broad mottled tonal patches
  for (let i = 0; i < 36; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 30 + rand() * 110;
    const dark = rand() > 0.45;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, dark ? 'rgba(54, 48, 38, 0.24)' : 'rgba(176, 166, 144, 0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const hg = hctx.createRadialGradient(x, y, 4, x, y, r);
    hg.addColorStop(0, dark ? 'rgba(60, 60, 60, 0.25)' : 'rgba(200, 200, 200, 0.2)');
    hg.addColorStop(1, 'rgba(128,128,128,0)');
    hctx.fillStyle = hg;
    hctx.beginPath();
    hctx.arc(x, y, r, 0, Math.PI * 2);
    hctx.fill();
  }

  // Exposed dark concrete patches where plaster peeled off
  for (let i = 0; i < 7; i++) {
    const x = rand() * size;
    const y = size * (0.2 + rand() * 0.72);
    const rx = 18 + rand() * 44;
    const ry = 12 + rand() * 34;
    ctx.fillStyle = 'rgba(64, 59, 52, 0.65)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    hctx.fillStyle = 'rgba(40, 40, 40, 0.7)';
    hctx.beginPath();
    hctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    hctx.fill();
  }

  // Bottom damp gradient
  const damp = ctx.createLinearGradient(0, size * 0.65, 0, size);
  damp.addColorStop(0, 'rgba(30, 34, 24, 0)');
  damp.addColorStop(1, 'rgba(22, 26, 18, 0.58)');
  ctx.fillStyle = damp;
  ctx.fillRect(0, size * 0.65, size, size * 0.35);

  drawWaterDrips(ctx, size, rand, 28);
  drawMossStreaks(ctx, size, rand, 20, 0.34, true);
  drawCracks(ctx, size, rand, 12, 'rgba(20, 16, 12, 0.72)');
  drawCracks(hctx, size, rand, 12, 'rgba(10, 10, 10, 0.9)');

  addOrganicNoise(ctx, size, 0.09, rand);
  addOrganicNoise(hctx, size, 0.14, rand);

  const map = configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true);
  const normalMap = configureTexture(createNormalMapFromCanvas(heightCanvas, 2.8), repeatX, repeatY, false);
  const roughnessMap = configureTexture(createRoughnessFromHeight(heightCanvas, 0.78, 0.98, true), repeatX, repeatY, false);
  return { map, normalMap, roughnessMap };
}

export function createPlasterTexture(size = 512): THREE.CanvasTexture {
  return createPlasterPBR(2, 1, size).map;
}

// ----------------------------------------------------------------------------
// 3. AGED CONCRETE PBR (poles, curbs, foundations)
// ----------------------------------------------------------------------------
export function createConcretePBR(repeatX = 1, repeatY = 2, size = 256): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(303);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  ctx.fillStyle = '#5a5c5e';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#808080';
  hctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 40; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 38;
    const dark = rand() > 0.5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, dark ? 'rgba(30, 32, 30, 0.25)' : 'rgba(130, 132, 128, 0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  drawMossStreaks(ctx, size, rand, 12, 0.28, true);
  drawCracks(ctx, size, rand, 6, 'rgba(20, 20, 20, 0.55)');
  addOrganicNoise(ctx, size, 0.14, rand);
  addOrganicNoise(hctx, size, 0.22, rand);

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 2.2), repeatX, repeatY, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.78, 0.96, true), repeatX, repeatY, false),
  };
}

// ----------------------------------------------------------------------------
// 4. DARK AGED WOOD PBR (doors, frames, altars, furniture)
// ----------------------------------------------------------------------------
export function createWoodPBR(repeatX = 1, repeatY = 1, size = 512): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(404);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  ctx.fillStyle = '#3a2417';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#888888';
  hctx.fillRect(0, 0, size, size);

  // Plank divisions
  const planks = 6;
  const plankW = size / planks;
  for (let p = 0; p < planks; p++) {
    const px = p * plankW;
    const toneShift = Math.floor((rand() - 0.5) * 18);
    ctx.fillStyle = `rgb(${58 + toneShift}, ${36 + Math.floor(toneShift * 0.6)}, ${23 + Math.floor(toneShift * 0.4)})`;
    ctx.fillRect(px, 0, plankW, size);

    // Grain lines along plank
    for (let g = 0; g < 18; g++) {
      const gx = px + rand() * plankW;
      ctx.strokeStyle = rand() > 0.3 ? 'rgba(18, 10, 5, 0.42)' : 'rgba(95, 62, 38, 0.22)';
      ctx.lineWidth = 0.8 + rand() * 1.6;
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.bezierCurveTo(
        gx + (rand() - 0.5) * 10,
        size * 0.33,
        gx + (rand() - 0.5) * 10,
        size * 0.66,
        gx + (rand() - 0.5) * 6,
        size,
      );
      ctx.stroke();

      hctx.strokeStyle = 'rgba(40, 40, 40, 0.35)';
      hctx.lineWidth = 1.0;
      hctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = 'rgba(10, 6, 4, 0.8)';
    ctx.fillRect(px, 0, 2.5, size);
    hctx.fillStyle = '#080808';
    hctx.fillRect(px, 0, 3, size);
  }

  addOrganicNoise(ctx, size, 0.09, rand);
  addOrganicNoise(hctx, size, 0.12, rand);

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 2.6), repeatX, repeatY, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.62, 0.9, true), repeatX, repeatY, false),
  };
}

export function createWoodTexture(size = 256): THREE.CanvasTexture {
  return createWoodPBR(1, 1, size).map;
}

// ----------------------------------------------------------------------------
// 5. MOSSY ROOF TILE PBR (Vietnamese clay yin-yang tiles)
// ----------------------------------------------------------------------------
export function createRoofTilePBR(repeatX = 4, repeatY = 4, size = 512): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(505);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  ctx.fillStyle = '#241410';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#141414';
  hctx.fillRect(0, 0, size, size);

  const cols = 10;
  const rows = 10;
  const w = size / cols;
  const h = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = -1; c <= cols; c++) {
      const x = c * w + (r % 2 === 0 ? 0 : w * 0.5);
      const y = r * h;
      const red = 62 + Math.floor((rand() - 0.5) * 28);
      const grn = 34 + Math.floor((rand() - 0.5) * 16);
      const blu = 26 + Math.floor((rand() - 0.5) * 12);

      // Tile body
      ctx.fillStyle = `rgb(${red}, ${grn}, ${blu})`;
      ctx.beginPath();
      ctx.arc(x, y, w * 0.54, 0, Math.PI, false);
      ctx.lineTo(x - w * 0.54, y - h * 0.45);
      ctx.lineTo(x + w * 0.54, y - h * 0.45);
      ctx.closePath();
      ctx.fill();

      // Highlight ridge
      ctx.fillStyle = 'rgba(200, 145, 115, 0.12)';
      ctx.fillRect(x - w * 0.12, y - h * 0.35, w * 0.24, h * 0.72);

      ctx.strokeStyle = 'rgba(0, 0, 0, 0.58)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Height gradient for curved tile normal
      const hg = hctx.createLinearGradient(x - w * 0.5, y, x + w * 0.5, y);
      hg.addColorStop(0, '#282828');
      hg.addColorStop(0.5, '#eaeaea');
      hg.addColorStop(1, '#282828');
      hctx.fillStyle = hg;
      hctx.beginPath();
      hctx.arc(x, y, w * 0.54, 0, Math.PI, false);
      hctx.fill();
    }
  }

  drawMossStreaks(ctx, size, rand, 28, 0.42, false);
  addOrganicNoise(ctx, size, 0.1, rand);

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 3.4), repeatX, repeatY, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.68, 0.94, true), repeatX, repeatY, false),
  };
}

export function createRoofTileTexture(repeatX = 4, repeatY = 4): THREE.CanvasTexture {
  return createRoofTilePBR(repeatX, repeatY, 512).map;
}

// ----------------------------------------------------------------------------
// 6. MAT & WINDOW TEXTURES
// ----------------------------------------------------------------------------
export function createMatTexture(repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#a08758';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(72, 54, 28, 0.38)' : 'rgba(198, 172, 118, 0.25)';
    ctx.fillRect(0, y, size, 3);
  }
  for (let x = 0; x < size; x += 28) {
    ctx.fillStyle = 'rgba(56, 40, 20, 0.24)';
    ctx.fillRect(x, 0, 2, size);
  }

  return configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true);
}

export function createWindowTexture(): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const rand = mulberry32(606);
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#0c1620');
  grad.addColorStop(0.5, '#192b3b');
  grad.addColorStop(1, '#080e14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Grime & condensation spots
  for (let i = 0; i < 48; i++) {
    ctx.fillStyle = `rgba(140, 175, 195, ${0.025 + rand() * 0.055})`;
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 8 + rand() * 24, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mullion grid lines
  ctx.fillStyle = '#201610';
  ctx.fillRect(size / 2 - 4, 0, 8, size);
  ctx.fillRect(0, size / 2 - 4, size, 8);
  ctx.strokeStyle = '#140d09';
  ctx.lineWidth = 10;
  ctx.strokeRect(0, 0, size, size);

  return configureTexture(new THREE.CanvasTexture(canvas), 1, 1, true);
}

// ----------------------------------------------------------------------------
// 7. DIRT, GRAVEL & WET RUT ROAD PBR
// ----------------------------------------------------------------------------
export function createDirtRoadPBR(repeatX = 2, repeatY = 24, size = 512): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(707);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  // Damp compacted earth base
  ctx.fillStyle = '#3b2e24';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#848484';
  hctx.fillRect(0, 0, size, size);

  // Longitudinal tire/foot ruts (darker & smoother)
  for (const rx of [size * 0.28, size * 0.72]) {
    const rg = ctx.createLinearGradient(rx - 44, 0, rx + 44, 0);
    rg.addColorStop(0, 'rgba(30, 22, 16, 0)');
    rg.addColorStop(0.5, 'rgba(20, 15, 11, 0.55)');
    rg.addColorStop(1, 'rgba(30, 22, 16, 0)');
    ctx.fillStyle = rg;
    ctx.fillRect(rx - 44, 0, 88, size);

    const hrg = hctx.createLinearGradient(rx - 44, 0, rx + 44, 0);
    hrg.addColorStop(0, 'rgba(130, 130, 130, 0)');
    hrg.addColorStop(0.5, 'rgba(40, 40, 40, 0.65)');
    hrg.addColorStop(1, 'rgba(130, 130, 130, 0)');
    hctx.fillStyle = hrg;
    hctx.fillRect(rx - 44, 0, 88, size);
  }

  // Moss/grass creep on road edges
  for (const ex of [0, size]) {
    const eg = ctx.createLinearGradient(ex, 0, ex === 0 ? 52 : size - 52, 0);
    eg.addColorStop(0, 'rgba(30, 44, 24, 0.68)');
    eg.addColorStop(1, 'rgba(30, 44, 24, 0)');
    ctx.fillStyle = eg;
    ctx.fillRect(ex === 0 ? 0 : size - 52, 0, 52, size);
  }

  // Scattered gravel, pebbles & aggregate
  for (let i = 0; i < 1800; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.8 + rand() * 3.8;
    const bright = rand() > 0.45;
    const v = bright ? 82 + Math.floor(rand() * 44) : 26 + Math.floor(rand() * 24);
    ctx.fillStyle = `rgba(${v}, ${Math.floor(v * 0.88)}, ${Math.floor(v * 0.76)}, ${0.35 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.65 + rand() * 0.5), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    const hv = bright ? 190 + Math.floor(rand() * 55) : 50;
    hctx.fillStyle = `rgba(${hv}, ${hv}, ${hv}, 0.7)`;
    hctx.beginPath();
    hctx.arc(x, y, r, 0, Math.PI * 2);
    hctx.fill();
  }

  addOrganicNoise(ctx, size, 0.1, rand);

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 2.8), repeatX, repeatY, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.42, 0.96, false), repeatX, repeatY, false),
  };
}

export function createDirtRoadTexture(repeatX = 2, repeatY = 20): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
} {
  const { map, normalMap } = createDirtRoadPBR(repeatX, repeatY, 512);
  return { map, normalMap };
}

// ----------------------------------------------------------------------------
// 8. RICE FIELD PBR
// ----------------------------------------------------------------------------
export function createRiceFieldTexture(repeatX = 20, repeatY = 40): {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
} {
  if (typeof document === 'undefined') {
    return { map: fallbackTexture(), normalMap: fallbackTexture() };
  }
  const rand = mulberry32(808);
  const size = 256;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#182415';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 8) {
    ctx.fillStyle = y % 16 === 0 ? 'rgba(12, 20, 12, 0.5)' : 'rgba(42, 66, 34, 0.42)';
    ctx.fillRect(0, y, size, 4);
  }
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(56, 82, 42, 0.25)' : 'rgba(10, 16, 10, 0.35)';
    ctx.fillRect(rand() * size, rand() * size, 2, 5);
  }

  const map = configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true);
  const normalMap = configureTexture(createNormalMapFromCanvas(canvas, 2.0), repeatX, repeatY, false);
  return { map, normalMap };
}

// ----------------------------------------------------------------------------
// 9. TREE BARK PBR
// ----------------------------------------------------------------------------
export function createBarkPBR(repeatX = 2, repeatY = 3, size = 256): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(909);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  ctx.fillStyle = '#2d2118';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#606060';
  hctx.fillRect(0, 0, size, size);

  // Deep vertical furrows
  for (let i = 0; i < 90; i++) {
    const x = rand() * size;
    const w = 2 + rand() * 8;
    const dark = rand() > 0.42;
    ctx.fillStyle = dark ? 'rgba(14, 10, 7, 0.6)' : 'rgba(72, 56, 42, 0.35)';
    ctx.fillRect(x, 0, w, size);

    hctx.fillStyle = dark ? 'rgba(20, 20, 20, 0.7)' : 'rgba(195, 195, 195, 0.5)';
    hctx.fillRect(x, 0, w, size);
  }
  // Subtle lichen/moss patches
  drawMossStreaks(ctx, size, rand, 12, 0.32, true);
  addOrganicNoise(ctx, size, 0.14, rand);

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), repeatX, repeatY, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 3.2), repeatX, repeatY, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.8, 0.98, true), repeatX, repeatY, false),
  };
}

// ----------------------------------------------------------------------------
// 10. ALPHA-CUTOUT FOLIAGE CLUSTER TEXTURE (for realistic 3D tree canopies)
// ----------------------------------------------------------------------------
export function createFoliageClusterTexture(size = 256): THREE.CanvasTexture {
  if (typeof document === 'undefined') return fallbackTexture();
  const rand = mulberry32(1010);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  // Central dark twig
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, size * 0.95);
  ctx.quadraticCurveTo(size * 0.46, size * 0.5, size * 0.52, size * 0.18);
  ctx.stroke();

  // Layered dark nocturnal leaves
  const leafCount = 46;
  for (let i = 0; i < leafCount; i++) {
    const t = i / leafCount;
    const cx = size * (0.2 + rand() * 0.6);
    const cy = size * (0.14 + rand() * 0.72);
    const rx = 10 + rand() * 20;
    const ry = 20 + rand() * 34;
    const ang = rand() * Math.PI * 2;
    const g = 34 + Math.floor(t * 28 + rand() * 20);
    const r = 16 + Math.floor(t * 14 + rand() * 10);
    const b = 15 + Math.floor(rand() * 12);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(8, 16, 8, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -ry * 0.8);
    ctx.lineTo(0, ry * 0.8);
    ctx.stroke();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ----------------------------------------------------------------------------
// 11. HUMAN SKIN & TACTICAL GLOVE PBR (First-person hands)
// ----------------------------------------------------------------------------
export function createSkinPBR(size = 256): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(1111);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  ctx.fillStyle = '#cf9978';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#888888';
  hctx.fillRect(0, 0, size, size);

  // Warm/cool skin mottling (blood flow / undertone variation)
  for (let i = 0; i < 40; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 52;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const tone = rand();
    if (tone < 0.45) {
      g.addColorStop(0, 'rgba(182, 110, 88, 0.16)');
    } else if (tone < 0.8) {
      g.addColorStop(0, 'rgba(130, 140, 152, 0.08)'); // faint vein tint
    } else {
      g.addColorStop(0, 'rgba(232, 188, 158, 0.14)');
    }
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine skin pores & creases
  for (let i = 0; i < 1200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = 'rgba(120, 74, 56, 0.08)';
    ctx.fillRect(x, y, 1.5, 1.5);
    hctx.fillStyle = 'rgba(65, 65, 65, 0.28)';
    hctx.fillRect(x, y, 1.5, 1.5);
  }

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), 2, 2, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 1.1), 2, 2, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.46, 0.68, true), 2, 2, false),
  };
}

export function createGlovePBR(size = 256): PBRTextureSet {
  if (typeof document === 'undefined') {
    const f = fallbackTexture();
    return { map: f, normalMap: f, roughnessMap: f };
  }
  const rand = mulberry32(1212);
  const canvas = createCanvas(size);
  const ctx = canvas.getContext('2d')!;
  const heightCanvas = createCanvas(size);
  const hctx = heightCanvas.getContext('2d')!;

  ctx.fillStyle = '#18191d';
  ctx.fillRect(0, 0, size, size);
  hctx.fillStyle = '#505050';
  hctx.fillRect(0, 0, size, size);

  // Micro-weave fabric grid
  const step = 4;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const alt = ((x + y) / step) % 2 === 0;
      ctx.fillStyle = alt ? 'rgba(42, 44, 50, 0.55)' : 'rgba(14, 15, 18, 0.55)';
      ctx.fillRect(x, y, step - 1, step - 1);
      hctx.fillStyle = alt ? '#b8b8b8' : '#303030';
      hctx.fillRect(x, y, step - 1, step - 1);
    }
  }
  addOrganicNoise(ctx, size, 0.08, rand);

  return {
    map: configureTexture(new THREE.CanvasTexture(canvas), 3, 3, true),
    normalMap: configureTexture(createNormalMapFromCanvas(heightCanvas, 1.8), 3, 3, false),
    roughnessMap: configureTexture(createRoughnessFromHeight(heightCanvas, 0.72, 0.94, true), 3, 3, false),
  };
}
