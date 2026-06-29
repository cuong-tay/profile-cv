type TechGlyphProps = {
  glyph: "terminal" | "nodes" | "database" | "cloud";
  className?: string;
};

export function TechGlyph({ glyph, className = "" }: TechGlyphProps) {
  return (
    <div
      aria-hidden="true"
      className={`glyph-chip ${className}`}
    >
      <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
        {glyph === "terminal" ? (
          <>
            <rect x="8" y="12" width="48" height="40" rx="10" className="glyph-stroke" />
            <path d="M18 25l8 7-8 7" className="glyph-stroke" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M32 39h12" className="glyph-stroke-soft" strokeLinecap="round" />
          </>
        ) : null}

        {glyph === "nodes" ? (
          <>
            <circle cx="18" cy="18" r="6" className="glyph-stroke" />
            <circle cx="46" cy="22" r="6" className="glyph-stroke" />
            <circle cx="32" cy="46" r="6" className="glyph-stroke" />
            <path d="M24 20l16 2M21 24l8 16M43 27l-8 14" className="glyph-stroke-soft" strokeLinecap="round" />
          </>
        ) : null}

        {glyph === "database" ? (
          <>
            <ellipse cx="32" cy="18" rx="16" ry="7" className="glyph-stroke" />
            <path d="M16 18v18c0 4 7 7 16 7s16-3 16-7V18" className="glyph-stroke" />
            <path d="M16 27c0 4 7 7 16 7s16-3 16-7M16 35c0 4 7 7 16 7s16-3 16-7" className="glyph-stroke-soft" />
          </>
        ) : null}

        {glyph === "cloud" ? (
          <>
            <path
              d="M20 42h22a8 8 0 001.2-15.9 11 11 0 00-21-2.7A7.5 7.5 0 0020 42z"
              className="glyph-stroke"
              strokeLinejoin="round"
            />
            <path d="M27 42v10M37 42v10" className="glyph-stroke-soft" strokeLinecap="round" />
          </>
        ) : null}
      </svg>
    </div>
  );
}
