'use client';

import { useEffect, useRef } from 'react';

/** A thin bar at the top of the window that fills as the chapter is read. */
export function ReadingProgress({ targetId }: { targetId: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.getElementById(targetId);
    const el = bar.current;
    if (!target || !el) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const total = rect.height - window.innerHeight * 0.6;
        const done = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        el.style.transform = `scaleX(${done})`;
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [targetId]);

  return <div ref={bar} aria-hidden className="reader-progress print:hidden" />;
}
