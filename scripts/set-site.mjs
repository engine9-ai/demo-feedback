// Put a Folio site id (fbs-xxxxxxxx, from Folio's /keys page or an agent's add_report_site) into every page's
// Report a problem script tag: npm run set-site fbs-1234abcd
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const id = process.argv[2] || '';
if (!/^fbs-[0-9a-f]{8}$/.test(id)) {
  console.error('Give the site id, like: npm run set-site fbs-1234abcd');
  process.exit(1);
}
const dir = new URL('../public/', import.meta.url);
for (const name of readdirSync(dir).filter((n) => n.endsWith('.html'))) {
  const file = new URL(name, dir);
  const html = readFileSync(file, 'utf8');
  const next = html.replace(/data-site="[^"]*"/g, `data-site="${id}"`);
  if (next !== html) writeFileSync(file, next);
  console.log(next === html ? `  ${name}: no tag` : `  ${name}: ${id}`);
}
