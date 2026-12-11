// Fails the build if leftovers that must never ship appear anywhere in dist/.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const textExt = new Set(['.html', '.css', '.js', '.xml', '.txt', '.json', '.svg']);
const rules = [
  { name: 'coming soon', re: /coming soon/i },
  { name: 'TODO', re: /TODO/ },
  { name: 'Fill these in', re: /Fill these in/i },
  { name: '00:03 fake timecode', re: /00:03/, ext: ['.html', '.css', '.js'] },
  { name: 'Google Fonts', re: /fonts\.googleapis\.com/ },
  { name: 'unfilled {PLACEHOLDER}', re: /\{[A-Z][A-Z_]{2,}\}/, ext: ['.html'] },
];

const hits = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    const ext = extname(name);
    if (!textExt.has(ext)) continue;
    const text = readFileSync(p, 'utf8');
    for (const r of rules) {
      if (r.ext && !r.ext.includes(ext)) continue;
      if (r.re.test(text)) hits.push(`${p.slice(root.length + 1)}: ${r.name}`);
    }
  }
})(root);

if (hits.length) {
  console.error(hits.join('\n'));
  process.exit(1);
}
console.log('check-grep: no forbidden strings in dist/');
