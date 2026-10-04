'use client';

import { scrollToElement } from '@/lib/site';

export default function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => scrollToElement(document.body)}
      className="font-mono text-xs text-muted hover:text-white transition-colors duration-200 cursor-pointer py-1"
      aria-label="Back to top"
    >
      ↑ Back to Top
    </button>
  );
}
