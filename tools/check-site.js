// Static checks: broken local links/images, duplicate IDs, basic a11y facts.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pages = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'tools') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) pages.push(full);
  }
}
walk(root);

const problems = [];
const idsByPage = new Map();
const allIds = new Set();

for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const rel = path.relative(root, page);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) problems.push(`${rel}: duplicate id #${id}`);
    seen.add(id);
    allIds.add(id);
  }
  idsByPage.set(page, seen);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (!url || url.startsWith('#') || url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:') || url.startsWith('data:')) continue;
    const clean = url.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = path.resolve(path.dirname(page), decodeURIComponent(clean));
    if (!fs.existsSync(target)) problems.push(`${rel}: missing ${clean}`);
  }
}

for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  const rel = path.relative(root, page);
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    const id = m[1];
    if (!idsByPage.get(page).has(id)) problems.push(`${rel}: missing in-page target #${id}`);
  }
  // Images without alt
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt=/.test(m[0])) problems.push(`${rel}: <img> without alt: ${m[0].slice(0, 90)}`);
    if (!/data-lightbox-img/.test(m[0]) && !/\swidth="\d+"/.test(m[0]) && !/style="[^"]*aspect-ratio/.test(m[0])) problems.push(`${rel}: <img> without width: ${m[0].slice(0, 90)}`);
    if (!/data-lightbox-img/.test(m[0]) && !/\sheight="\d+"/.test(m[0]) && !/style="[^"]*aspect-ratio/.test(m[0])) problems.push(`${rel}: <img> without height: ${m[0].slice(0, 90)}`);
  }
  if (!/<html[^>]*lang="pt-BR"/.test(html)) problems.push(`${rel}: html lang missing`);
  if (!/<meta name="viewport"/.test(html)) problems.push(`${rel}: viewport missing`);
  if (!/<link rel="canonical" href="https:\/\//.test(html)) problems.push(`${rel}: canonical missing`);
  if (!/<meta name="description" content="[^"]{40,}"/.test(html)) problems.push(`${rel}: meta description missing/short`);
  if (!/<meta property="og:image" content="https:\/\//.test(html)) problems.push(`${rel}: og:image missing`);
  const h1s = [...html.matchAll(/<h1\b/g)].length;
  if (h1s !== 1) problems.push(`${rel}: expected 1 h1, found ${h1s}`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ld.length) problems.push(`${rel}: JSON-LD missing`);
  for (const m of ld) {
    try {
      const data = JSON.parse(m[1]);
      const collect = node => {
        if (!node || typeof node !== 'object') return [];
        let out = node['@type'] ? [node['@type']] : [];
        if (Array.isArray(node['@graph'])) node['@graph'].forEach(child => { out = out.concat(collect(child)); });
        return out.flat();
      };
      const types = collect(data).join(', ');
      if (!types) problems.push(`${rel}: JSON-LD without @type`);
    } catch (err) {
      problems.push(`${rel}: invalid JSON-LD (${err.message})`);
    }
  }
  if (rel !== 'index.html' && !/class="breadcrumb"/.test(html)) problems.push(`${rel}: breadcrumb missing`);
}

console.log(`Checked ${pages.length} pages.`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems) console.log(' - ' + p);
  process.exitCode = 1;
} else {
  console.log('No static problems found.');
}
