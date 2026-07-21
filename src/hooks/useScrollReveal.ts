'use client';

import { useRef, useState, useEffect } from 'react';

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
    // `visible` is intentionally omitted: once true, re-running would only re-attach an observer we'd immediately skip.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threshold]);

  return { ref, visible };
}
