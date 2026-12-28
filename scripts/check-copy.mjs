// Fails when a built page names a particular AI agent product. See "Copy" in DESIGN.md.
import { globSync, readFileSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url).pathname;
// "Cursor" is matched with its capital only, since a cursor is also an ordinary word.
const names = [/\bclaude\b/i, /\bt3 ?code\b/i, /\bcodex\b/i, /\bcopilot\b/i, /\bCursor\b/];

const pages = globSync('**/*.html', { cwd: dist });
if (!pages.length) {
  console.error('No pages in dist/. Run the build first.');
  process.exit(1);
}

let failed = false;
for (const page of pages) {
  const html = readFileSync(dist + page, 'utf8').replace(/<(script|style)\b.*?<\/\1>/gis, ' ');
  // Text a visitor can see or hear, or that a link preview shows.
  const spoken = [...html.matchAll(/\s(?:content|alt|title|aria-label|placeholder)="([^"]*)"/gi)].map((m) => m[1]);
  // Inline tags can split a name, so check with them both removed and spaced.
  const texts = [html.replace(/<[^>]*>/g, ''), html.replace(/<[^>]*>/g, ' '), ...spoken];
  const found = new Set();
  for (const text of texts) {
    const plain = text.replace(/&nbsp;|&#160;|\s+/g, ' ');
    for (const name of names) {
      const match = plain.match(name);
      if (match) found.add(match[0]);
    }
  }
  if (found.size) {
    failed = true;
    console.error(`${page} names an AI agent product: ${[...found].join(', ')}. Say "your agent" instead.`);
  }
}
if (failed) process.exit(1);
console.log(`Copy check passed on ${pages.length} pages.`);
