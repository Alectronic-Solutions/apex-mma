interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
  /** Heading id for aria-labelledby on the parent section. */
  id?: string;
}

/** Centered eyebrow / title / intro block used at the top of every home-page section. */
export default function SectionHeader({ eyebrow, title, intro, className = '', id }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col items-center text-center mb-12 md:mb-16 ${className}`}>
      <p className="font-mono text-[11px] sm:text-xs text-muted uppercase tracking-[0.3em] inline-flex items-center gap-3">
        <span className="w-6 h-px bg-border-strong" aria-hidden="true" />
        {eyebrow}
        <span className="w-6 h-px bg-border-strong" aria-hidden="true" />
      </p>
      <h2
        id={id}
        className="font-display font-black uppercase text-white leading-[0.9] mt-4"
        style={{ fontSize: 'clamp(2.5rem, 7vw, 4.75rem)' }}
      >
        {title}
      </h2>
      {intro && (
        <p className="font-sans text-base md:text-lg text-muted leading-relaxed mt-5 max-w-xl">{intro}</p>
      )}
    </div>
  );
}
