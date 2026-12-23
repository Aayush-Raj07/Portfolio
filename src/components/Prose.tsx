import type { Block } from '../data/projects';
import { TargetScaleDemo } from './TargetScaleDemo';
import { UpiParserDemo } from './UpiParserDemo';

/** Renders `**bold**` and `` `code` `` spans inside plain data strings. */
export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter((part) => part.length > 0);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={index}>{part.slice(1, -1)}</code>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        switch (block.kind) {
          case 'h2':
            return (
              <h2 id={block.id} key={index} tabIndex={-1}>
                {block.text}
              </h2>
            );
          case 'h3':
            return <h3 key={index}>{block.text}</h3>;
          case 'p':
            return (
              <p key={index}>
                <InlineText text={block.text} />
              </p>
            );
          case 'ul':
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ol>
            );
          case 'callout':
            return (
              <div
                className={`callout ${block.tone === 'warn' ? 'callout--warn' : 'callout--note'}`}
                key={index}
                role="note"
              >
                {block.title && <p className="callout-title">{block.title}</p>}
                <p>
                  <InlineText text={block.text} />
                </p>
              </div>
            );
          case 'code':
            return (
              <figure className="code-block" key={index}>
                <pre tabIndex={0}>
                  <code>{block.code}</code>
                </pre>
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
          case 'demo':
            return (
              <div className="demo-embed" key={index}>
                <div className="demo-embed-head">
                  <span className="demo-embed-dot" aria-hidden="true" />
                  <span>
                    {block.demo === 'upi'
                      ? 'Live demo · UPI receipt parser'
                      : 'Live demo · Heatmap level logic'}
                  </span>
                  <span className="demo-embed-runs">runs in your browser</span>
                </div>
                {block.demo === 'upi' ? <UpiParserDemo /> : <TargetScaleDemo />}
              </div>
            );
        }
      })}
    </div>
  );
}
