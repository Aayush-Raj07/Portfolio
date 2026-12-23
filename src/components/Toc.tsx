import { useEffect, useState, type MouseEvent } from 'react';
import { prefersReducedMotion } from '../lib/hooks';

export type TocItem = { id: string; text: string };

function jumpToHeading(event: MouseEvent<HTMLAnchorElement>, id: string, onActive: (id: string) => void) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  target.focus({ preventScroll: true });
  window.history.replaceState(window.history.state, '', `#${id}`);
  onActive(id);
}

/**
 * In-page table of contents with scroll-spy. Desktop shows a sticky rail;
 * small screens get a collapsible <details> block above the article.
 */
export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-104px 0px -66% 0px', threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <>
      <details className="toc-mobile">
        <summary>
          <span>On this page</span>
          <span className="toc-mobile-count">{items.length} sections</span>
        </summary>
        <ol>
          {items.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                onClick={(event) => jumpToHeading(event, item.id, setActive)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </details>

      <nav className="toc-desktop" aria-label="On this page">
        <p className="toc-label">On this page</p>
        <ol>
          {items.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : undefined}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={(event) => jumpToHeading(event, item.id, setActive)}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.text}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
