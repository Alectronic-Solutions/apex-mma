interface ApexLogoProps {
  size?: number;
  showWordmark?: boolean;
}

// Lightning bolt fitted to a 24x40 viewBox.
const BOLT_PATH = 'M16 2 L8 20 L14 20 L8 38 L22 16 L15 16 Z';

export default function ApexLogo({ size = 32, showWordmark = true }: ApexLogoProps) {
  return (
    <span className="inline-flex items-center gap-2" aria-label="Apex MMA" role="img">
      <svg
        width={size * 0.6}
        height={size}
        viewBox="0 0 24 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_6px_rgba(250,250,250,0.35)]"
      >
        <path d={BOLT_PATH} fill="#FAFAFA" />
      </svg>
      {showWordmark && (
        <span
          aria-hidden="true"
          className="font-display font-black uppercase text-foreground leading-none tracking-tight whitespace-nowrap"
          style={{ fontSize: size * 0.72 }}
        >
          Apex MMA
        </span>
      )}
    </span>
  );
}
