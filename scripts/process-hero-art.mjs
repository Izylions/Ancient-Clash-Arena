import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const HERO_OUT = path.join(rootDir, 'public', 'assets', 'heroes');
const PORTRAIT_OUT = path.join(rootDir, 'public', 'assets', 'portraits');
const ART_OUT = path.join(rootDir, 'public', 'assets', 'art');

function colorDist(r1, g1, b1, r2, g2, b2) {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

/**
 * Removes uniform studio background via 4-edge BFS flood-fill + soft edge feathering,
 * then writes 384x384 full-body WebP sprite and 256x256 upper-body portrait WebP.
 */
export async function processHeroSprite(inputPath, heroId, bgHint = 'auto') {
  fs.mkdirSync(HERO_OUT, { recursive: true });
  fs.mkdirSync(PORTRAIT_OUT, { recursive: true });

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const buf = Buffer.from(data);

  // Sample 4 corners to find background color
  const corners = [
    [2, 2],
    [w - 3, 2],
    [2, h - 3],
    [w - 3, h - 3],
  ];
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  for (const [cx, cy] of corners) {
    const idx = (cy * w + cx) * 4;
    sumR += buf[idx];
    sumG += buf[idx + 1];
    sumB += buf[idx + 2];
  }
  const bgR = Math.round(sumR / corners.length);
  const bgG = Math.round(sumG / corners.length);
  const bgB = Math.round(sumB / corners.length);

  // Also check dominant green/magenta chroma bias
  const isGreenScreen = bgHint === 'green' || (bgHint === 'auto' && bgG > bgR + 40 && bgG > bgB + 40);
  const isMagentaScreen =
    bgHint === 'magenta' || (bgHint === 'auto' && bgR > bgG + 40 && bgB > bgG + 40);

  const isBgLike = (idx) => {
    const r = buf[idx];
    const g = buf[idx + 1];
    const b = buf[idx + 2];
    if (colorDist(r, g, b, bgR, bgG, bgB) <= 78) return true;
    if (isGreenScreen && g > 135 && g - Math.max(r, b) > 38) return true;
    if (isMagentaScreen && r > 135 && b > 135 && Math.min(r, b) - g > 38) return true;
    return false;
  };

  const isStrictChromaHole = (idx) => {
    const r = buf[idx];
    const g = buf[idx + 1];
    const b = buf[idx + 2];
    if (isGreenScreen && g > 160 && g - Math.max(r, b) > 55) return true;
    if (isMagentaScreen && r > 160 && b > 160 && Math.min(r, b) - g > 55) return true;
    return false;
  };

  // Corner/border BFS flood fill + enclosed strict chroma holes (arm/weapon gaps)
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const pushIfBg = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    const idx = p * 4;
    if (isBgLike(idx)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  for (let p = 0; p < w * h; p++) {
    if (!visited[p] && isStrictChromaHole(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    const y = (p - x) / w;
    buf[p * 4 + 3] = 0;

    if (x > 0) pushIfBg(x - 1, y);
    if (x < w - 1) pushIfBg(x + 1, y);
    if (y > 0) pushIfBg(x, y - 1);
    if (y < h - 1) pushIfBg(x, y + 1);
  }

  // 1px fringe despill on foreground pixels touching transparent background
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (visited[p]) continue;
      const touchesBg =
        visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w];
      if (!touchesBg) continue;
      const idx = p * 4;
      const r = buf[idx];
      const g = buf[idx + 1];
      const b = buf[idx + 2];
      if (isGreenScreen && g > Math.max(r, b)) {
        buf[idx + 1] = Math.round((r + b) * 0.5);
        buf[idx + 3] = 200;
      } else if (isMagentaScreen && Math.min(r, b) > g) {
        const cap = Math.round(g * 1.15);
        buf[idx] = Math.min(r, cap + 30);
        buf[idx + 2] = Math.min(b, cap + 30);
        buf[idx + 3] = 200;
      } else if (colorDist(r, g, b, bgR, bgG, bgB) < 95) {
        buf[idx + 3] = 170;
      }
    }
  }

  // Compute tight bounding box of non-transparent pixels
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (buf[(y * w + x) * 4 + 3] > 24) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX <= minX || maxY <= minY) {
    throw new Error(`No foreground detected for ${heroId}`);
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const trimmedBuf = await sharp(buf, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .png()
    .toBuffer();

  const heroOutPath = path.join(HERO_OUT, `${heroId}.webp`);
  await sharp(trimmedBuf)
    .resize(360, 360, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: 12, bottom: 12, left: 12, right: 12, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88, alphaQuality: 92 })
    .toFile(heroOutPath);

  // Portrait crop: focus on upper 60% of the trimmed hero figure
  const portCropH = Math.max(40, Math.round(cropH * 0.58));
  const portSquare = Math.min(cropW, portCropH);
  const portLeft = Math.max(0, Math.round((cropW - portSquare) / 2));
  const portOutPath = path.join(PORTRAIT_OUT, `${heroId}.webp`);

  await sharp(trimmedBuf)
    .extract({ left: portLeft, top: 0, width: portSquare, height: portSquare })
    .resize(256, 256, { fit: 'cover' })
    .webp({ quality: 88, alphaQuality: 92 })
    .toFile(portOutPath);

  return { heroOutPath, portOutPath };
}

export async function processBackdrop(inputPath, outName = 'arena_backdrop.webp') {
  fs.mkdirSync(ART_OUT, { recursive: true });
  const outPath = path.join(ART_OUT, outName);
  await sharp(inputPath)
    .resize(720, 1280, { fit: 'cover' })
    .webp({ quality: 86 })
    .toFile(outPath);
  return outPath;
}

// CLI entry point
if (process.argv[1] && process.argv[1].endsWith('process-hero-art.mjs')) {
  const args = process.argv.slice(2);
  if (args[0] === '--backdrop' && args[1]) {
    processBackdrop(args[1]).then((p) => console.log('Backdrop written:', p));
  } else if (args[0] && args[1]) {
    const bgFlag = args.find((a) => a.startsWith('--bg='))?.split('=')[1] ?? 'auto';
    processHeroSprite(args[0], args[1], bgFlag).then((res) =>
      console.log(`Processed ${args[1]}:`, res),
    );
  }
}
