import { useEffect } from 'react';
import seoData from '../data/seo.json';
import { SITE_URL } from '../data/site';

export type SeoEntry = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  type: string;
  jsonLd?: unknown[];
  noindex?: boolean;
  /** Set to null to omit the canonical link (used for the 404 page). */
  canonical?: string | null;
};

const SEO = seoData as Record<string, SeoEntry>;

function upsertMeta(attribute: 'name' | 'property', key: string, content: string | null) {
  const existing = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (content === null) {
    existing?.remove();
    return;
  }
  const element = existing ?? document.createElement('meta');
  if (!existing) {
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (href === null) {
    existing?.remove();
    return;
  }
  const element = existing ?? document.createElement('link');
  if (!existing) {
    element.rel = 'canonical';
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/**
 * Keeps title, description, canonical, Open Graph, Twitter and JSON-LD tags in
 * sync with the active route. The same manifest powers the static HTML copies
 * generated at build time, so direct loads and SPA navigation agree.
 */
export function Seo({ path, entry: customEntry }: { path: string; entry?: SeoEntry }) {
  const entry = customEntry ?? SEO[path];

  useEffect(() => {
    if (!entry) return;

    const canonical =
      entry.canonical === null ? null : `${SITE_URL}${entry.canonical ?? (path === '/' ? '/' : path)}`;
    const image = entry.image.startsWith('http') ? entry.image : `${SITE_URL}${entry.image}`;

    document.title = entry.title;
    upsertMeta('name', 'description', entry.description);
    upsertCanonical(canonical);
    upsertMeta('name', 'robots', entry.noindex ? 'noindex, nofollow' : 'index, follow');

    upsertMeta('property', 'og:type', entry.type);
    upsertMeta('property', 'og:title', entry.title);
    upsertMeta('property', 'og:description', entry.description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', entry.imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', entry.title);
    upsertMeta('name', 'twitter:description', entry.description);
    upsertMeta('name', 'twitter:image', image);
    upsertMeta('name', 'twitter:image:alt', entry.imageAlt);

    let script = document.getElementById('route-jsonld') as HTMLScriptElement | null;
    if (entry.jsonLd && entry.jsonLd.length) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'route-jsonld';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(entry.jsonLd);
    } else if (script) {
      script.remove();
    }
  }, [entry, path]);

  return null;
}
