import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ICONS_DIR = path.resolve(__dirname, "..", "web", "icons");
fs.mkdirSync(ICONS_DIR, { recursive: true });

// Minimal pure-Node PNG encoder
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0; // filter None
    rgba.copy(raw, rowStart + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

function distToSegment(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

function roundedBoxDist(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - hw + r;
  const qy = Math.abs(py - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function renderIcon(size) {
  const buf = Buffer.alloc(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Normalized coords in [0, 1]
      const u = (x + 0.5) / size;
      const v = (y + 0.5) / size;

      // Dark background gradient (#0b1120 -> #101b33)
      let r = 11 + v * 7;
      let g = 17 + v * 12;
      let b = 32 + v * 22;

      // Subtle glow in center
      const centerDist = Math.hypot(u - 0.5, v - 0.48);
      const glow = Math.max(0, 1 - centerDist * 1.9);
      r += glow * 10;
      g += glow * 32;
      b += glow * 58;

      // Inner rounded badge
      const badgeD = roundedBoxDist(u, v, 0.5, 0.5, 0.36, 0.36, 0.11);
      if (badgeD < 0.008) {
        const alpha = Math.max(0, Math.min(1, (0.008 - badgeD) / 0.014));
        const t = (u + v) * 0.5;
        const br = 2 + t * 54;   // #0284c7 -> #38bdf8
        const bg = 132 + t * 57;
        const bb = 199 + t * 49;
        r = r * (1 - alpha) + br * alpha;
        g = g * (1 - alpha) + bg * alpha;
        b = b * (1 - alpha) + bb * alpha;
      }

      // Draw crisp white "IA" letters + spark dot
      const stroke = 0.043;
      const dI = distToSegment(u, v, 0.35, 0.36, 0.35, 0.64);
      const dA1 = distToSegment(u, v, 0.49, 0.64, 0.585, 0.36);
      const dA2 = distToSegment(u, v, 0.585, 0.36, 0.68, 0.64);
      const dAbar = distToSegment(u, v, 0.525, 0.555, 0.645, 0.555);
      // Small spark / star dot above I
      const dDot = Math.hypot(u - 0.35, v - 0.275) - 0.028;

      const dGlyph = Math.min(dI - stroke, dA1 - stroke, dA2 - stroke, dAbar - stroke * 0.85, dDot);
      if (dGlyph < 0.006) {
        const alpha = Math.max(0, Math.min(1, (0.006 - dGlyph) / 0.012));
        r = r * (1 - alpha) + 255 * alpha;
        g = g * (1 - alpha) + 255 * alpha;
        b = b * (1 - alpha) + 255 * alpha;
      }

      const idx = (y * size + x) * 4;
      buf[idx] = Math.max(0, Math.min(255, Math.round(r)));
      buf[idx + 1] = Math.max(0, Math.min(255, Math.round(g)));
      buf[idx + 2] = Math.max(0, Math.min(255, Math.round(b)));
      buf[idx + 3] = 255;
    }
  }

  return encodePng(size, size, buf);
}

const targets = [
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
  { name: "apple-touch-icon.png", size: 180 }
];

for (const t of targets) {
  const png = renderIcon(t.size);
  fs.writeFileSync(path.join(ICONS_DIR, t.name), png);
  console.log(`Gerado ${t.name} (${t.size}x${t.size}, ${png.length} bytes)`);
}
