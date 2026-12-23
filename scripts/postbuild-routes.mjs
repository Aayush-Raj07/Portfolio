/**
 * Post-build: writes a static HTML file for every route with its own title,
 * description, canonical, Open Graph, Twitter and JSON-LD tags, plus a
 * noindex 404.html. Vercel's cleanUrls serves /work/cropcare-ai from
 * work/cropcare-ai.html, so crawlers and link unfurlers get real metadata
 * before any JavaScript runs.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const SITE_URL = 'https://aayush-raj-portfolio.vercel.app';

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const seo = JSON.parse(await readFile(path.join(root, 'src/data/seo.json'), 'utf8'));

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeText = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const escapeScript = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function mustReplace(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`postbuild: could not find ${label}`);
  return html.replace(pattern, replacement);
}

function setMeta(html, attribute, key, content) {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[\\s\\S]*?/>`);
  if (content === null) {
    return mustReplace(html, pattern, '', `meta ${key}`);
  }
  return mustReplace(
    html,
    pattern,
    `<meta ${attribute}="${key}" content="${escapeAttr(content)}" />`,
    `meta ${key}`,
  );
}

function renderRoute(baseHtml, route, entry) {
  const canonical =
    entry.canonical === null ? null : `${SITE_URL}${entry.canonical ?? (route === '/' ? '/' : route)}`;
  const image = entry.image.startsWith('http') ? entry.image : `${SITE_URL}${entry.image}`;

  let html = baseHtml;

  html = mustReplace(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeText(entry.title)}</title>`, 'title');

  html = setMeta(html, 'name', 'description', entry.description);
  html = setMeta(html, 'name', 'robots', entry.noindex ? 'noindex, nofollow' : 'index, follow');

  if (canonical === null) {
    html = mustReplace(html, /\s*<link\s+rel="canonical"[\s\S]*?\/>/, '', 'canonical link');
  } else {
    html = mustReplace(
      html,
      /<link\s+rel="canonical"[\s\S]*?\/>/,
      `<link rel="canonical" href="${escapeAttr(canonical)}" />`,
      'canonical link',
    );
  }

  html = setMeta(html, 'property', 'og:type', entry.type);
  html = setMeta(html, 'property', 'og:title', entry.title);
  html = setMeta(html, 'property', 'og:description', entry.description);
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', entry.imageAlt);

  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setMeta(html, 'name', 'twitter:title', entry.title);
  html = setMeta(html, 'name', 'twitter:description', entry.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = setMeta(html, 'name', 'twitter:image:alt', entry.imageAlt);

  const jsonLd =
    Array.isArray(entry.jsonLd) && entry.jsonLd.length
      ? `<script type="application/ld+json" id="route-jsonld">${escapeScript(entry.jsonLd)}</script>`
      : '';
  html = mustReplace(html, /<!-- route-jsonld -->/, jsonLd, 'route-jsonld placeholder');

  return html;
}

function outputFileForRoute(route) {
  if (route === '/') return 'index.html';
  return `${route.replace(/^\//, '')}.html`;
}

let written = 0;
for (const [route, entry] of Object.entries(seo)) {
  const html = renderRoute(template, route, entry);
  const file = path.join(dist, outputFileForRoute(route));
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html, 'utf8');
  written += 1;
}

// `/work` is a client-side redirect to `/#work`, so give it an SPA entry too.
await writeFile(path.join(dist, 'work.html'), template, 'utf8');
written += 1;

const notFound = renderRoute(template, '/404', {
  title: 'Page not found — Aayush Raj',
  description:
    'That page does not exist. Explore Aayush Raj’s work: CropCareAI, FocusHero, Len-Den, technical notes and résumé.',
  image: '/og-image.png',
  imageAlt: 'Aayush Raj — Full-Stack & Mobile Developer',
  type: 'website',
  noindex: true,
  canonical: null,
});
await writeFile(path.join(dist, '404.html'), notFound, 'utf8');
written += 1;

console.log(`postbuild: wrote ${written} HTML files (${Object.keys(seo).length} routes + 404.html)`);
