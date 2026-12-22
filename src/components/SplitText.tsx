import React, { useLayoutEffect, useRef, useState } from 'react';

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'p';
  style?: React.CSSProperties;
  /** Width in px of the empty gap in the middle of every row (where the character sits). */
  gap?: number;
}

/**
 * Renders text so each row reads left -> (gap) -> right.
 * The text is wrapped to the width of ONE half, then consecutive wrapped lines
 * are paired up: line 1 goes left of the gap, line 2 right of it, line 3 left
 * of the next row, and so on. Reading left to right, then down, is continuous.
 * On narrow screens it falls back to plain wrapped text.
 */
export const SplitText: React.FC<SplitTextProps> = ({ text, as = 'p', style, gap = 340 }) => {
  const Tag = as;
  const wrapRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [lines, setLines] = useState<string[]>([]);

  const words = text.split(' ');
  const half = Math.max((width - gap) / 2, 120);

  // Track container width + breakpoint
  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => {
      setWidth(el.clientWidth);
      setNarrow(mq.matches);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    mq.addEventListener('change', update);
    return () => {
      ro.disconnect();
      mq.removeEventListener('change', update);
    };
  }, []);

  // Measure where the words wrap at half width
  useLayoutEffect(() => {
    if (narrow || width === 0) return;

    const measure = () => {
      const m = measureRef.current;
      if (!m) return;
      const spans = Array.from(m.querySelectorAll('span'));
      const result: string[] = [];
      let currentTop = -1;
      spans.forEach((s, i) => {
        const top = (s as HTMLElement).offsetTop;
        if (top !== currentTop) {
          result.push(words[i]);
          currentTop = top;
        } else {
          result[result.length - 1] += ' ' + words[i];
        }
      });
      setLines((prev) =>
        prev.length === result.length && prev.every((l, i) => l === result[i]) ? prev : result
      );
    };

    measure();
    // Re-measure once web fonts are ready (metrics change)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
  }, [narrow, width, half, text]); // eslint-disable-line react-hooks/exhaustive-deps

  const rows: Array<[string, string]> = [];
  for (let i = 0; i < lines.length; i += 2) {
    rows.push([lines[i], lines[i + 1] ?? '']);
  }

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>
      {/* Hidden measurer: same typography, one half wide */}
      {!narrow && (
        <Tag
          ref={measureRef as never}
          aria-hidden="true"
          style={{
            ...style,
            position: 'absolute',
            visibility: 'hidden',
            pointerEvents: 'none',
            width: half,
            margin: 0,
            left: 0,
            top: 0,
          }}
        >
          {words.map((w, i) => (
            <React.Fragment key={i}>
              <span>{w}</span>
              {i < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          ))}
        </Tag>
      )}

      {narrow || lines.length === 0 ? (
        <Tag style={style}>{text}</Tag>
      ) : (
        <Tag style={style}>
          {rows.map(([left, right], i) => (
            <span
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: `1fr ${gap}px 1fr`,
              }}
            >
              <span style={{ gridColumn: 1, textAlign: 'right' }}>{left}</span>
              <span style={{ gridColumn: 3, textAlign: 'left' }}>{right}</span>
            </span>
          ))}
        </Tag>
      )}
    </div>
  );
};
