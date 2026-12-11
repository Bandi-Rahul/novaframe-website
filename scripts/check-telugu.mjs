// Telugu copy must never change without the owner knowing. The fixture holds every lang="te" paragraph
// of the original single-page site (extracted from site/index.html at commit 2a7a4e6).
//   node scripts/check-telugu.mjs            checks dist/ against the fixture
//   node scripts/check-telugu.mjs --extract <old-index.html>   rewrites the fixture
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const fixture = fileURLToPath(new URL('./telugu-source.json', import.meta.url));
const teRe = /<p[^>]*lang="te"[^>]*>([^<]*)<\/p>/g;
const extract = (html) => [...html.matchAll(teRe)].map((m) => m[1]);

if (process.argv[2] === '--extract') {
  const strings = extract(readFileSync(process.argv[3], 'utf8'));
  writeFileSync(fixture, JSON.stringify(strings, null, 2) + '\n', 'utf8');
  console.log(`wrote ${strings.length} Telugu strings`);
  process.exit(0);
}

const expected = JSON.parse(readFileSync(fixture, 'utf8'));
const root = fileURLToPath(new URL('../dist', import.meta.url));
const found = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) found.push(...extract(readFileSync(p, 'utf8')));
  }
})(root);

const errors = [];
for (const s of expected) {
  if (!found.some((f) => Buffer.from(f, 'utf8').equals(Buffer.from(s, 'utf8')))) errors.push(`missing or changed: ${s}`);
}
for (const f of found) {
  if (!expected.includes(f)) errors.push(`unexpected Telugu text: ${f}`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`check-telugu: ${expected.length} Telugu strings byte-identical (${found.length} occurrences in dist/)`);
