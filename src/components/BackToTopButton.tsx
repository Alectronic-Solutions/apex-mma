'use client';

export default function BackToTopButton() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="font-mono text-xs text-muted hover:text-white transition-colors duration-200 cursor-pointer ml-2"
      aria-label="Back to top"
    >
      ↑ Back to Top
    </button>
  );
}
