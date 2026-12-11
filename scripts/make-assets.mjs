// One-off generator for the committed brand images: favicon.ico, apple-touch-icon.png, logo.png, og/default.png.
// Run with: node scripts/make-assets.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const font = (p) => readFileSync(new URL(`../node_modules/${p}`, import.meta.url));
const fonts = [
  { name: 'Anek Telugu', data: font('@fontsource/anek-telugu/files/anek-telugu-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Hind Guntur', data: font('@fontsource/hind-guntur/files/hind-guntur-latin-400-normal.woff'), weight: 400, style: 'normal' },
];

const INK = '#17130E', PAPER = '#F6F1E8', GOLD = '#E9A100';
const icon = (size, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" rx="${bg ? 0 : 7}" fill="${INK}"/><path d="M6 12V6h6M20 6h6v6M26 20v6h-6M12 26H6v-6" fill="none" stroke="${PAPER}" stroke-width="2"/><path d="M16 10l1.7 4.3L22 16l-4.3 1.7L16 22l-1.7-4.3L10 16l4.3-1.7z" fill="${GOLD}"/></svg>`;

// favicon.ico: a single 32x32 PNG inside an ICO container.
const png32 = await sharp(Buffer.from(icon(32))).resize(32, 32).png().toBuffer();
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head[6] = 32; head[7] = 32; head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(png32.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, png32]));

await sharp(Buffer.from(icon(180, true))).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(icon(512, false))).resize(512, 512).png().toFile('public/logo.png');

// Open Graph image, 1200x630.
const el = (type, props, ...children) => ({ type, props: { ...props, children: children.length === 1 ? children[0] : children } });
const frame = el('svg', { width: 120, height: 120, viewBox: '0 0 28 28', fill: 'none' },
  el('path', { d: 'M3 10V3h7M18 3h7v7M25 18v7h-7M10 25H3v-7', stroke: PAPER, 'stroke-width': 1.6 }),
  el('path', { d: 'M14 8l1.6 4.4L20 14l-4.4 1.6L14 20l-1.6-4.4L8 14l4.4-1.6z', fill: GOLD }));
const tree = el('div', { style: { width: 1200, height: 630, background: INK, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 96, color: PAPER } },
  frame,
  el('div', { style: { fontFamily: 'Anek Telugu', fontWeight: 700, fontSize: 132, marginTop: 36, letterSpacing: -3, lineHeight: 1 } }, 'Novaframe'),
  el('div', { style: { fontFamily: 'Hind Guntur', fontSize: 42, marginTop: 24, color: '#CFC6B8' } }, 'Reels and websites for local businesses in AP and Telangana'),
  el('div', { style: { width: 120, height: 6, background: GOLD, marginTop: 40 } }));
const svg = await satori(tree, { width: 1200, height: 630, fonts });
mkdirSync('public/og', { recursive: true });
writeFileSync('public/og/default.png', new Resvg(svg).render().asPng());
console.log('assets written');
