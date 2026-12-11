// Checks every built HTML page: exactly one <h1>, a unique <title> and meta description, a canonical link
// (pages marked noindex are exempt), and sane title and description lengths.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../dist', import.meta.url));
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) pages.push(p);
  }
})(root);

const titles = new Map();
const descriptions = new Map();
const errors = [];

for (const file of pages) {
  const rel = file.slice(root.length + 1).replace(/\\/g, '/');
  const html = readFileSync(file, 'utf8');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1s}`);

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (!title) errors.push(`${rel}: missing <title>`);
  else {
    if (titles.has(title)) errors.push(`${rel}: duplicate <title> (also ${titles.get(title)})`);
    titles.set(title, rel);
    if (title.length > 60) errors.push(`${rel}: title is ${title.length} chars (max 60)`);
  }

  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  if (!desc) errors.push(`${rel}: missing meta description`);
  else {
    if (descriptions.has(desc)) errors.push(`${rel}: duplicate meta description (also ${descriptions.get(desc)})`);
    descriptions.set(desc, rel);
    if (desc.length > 160) errors.push(`${rel}: description is ${desc.length} chars (max 160)`);
  }

  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  if (!noindex && !/<link rel="canonical" href="https:\/\/getnovaframe\.in\/[^"]*"/.test(html)) {
    errors.push(`${rel}: missing canonical link`);
  }
  if (!/<meta property="og:image" content="https:\/\/getnovaframe\.in\/[^"]+"/.test(html)) errors.push(`${rel}: missing og:image`);
  if (rel === '404.html' && !noindex) errors.push('404.html should be noindex');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`check-pages: ${pages.length} pages OK`);
