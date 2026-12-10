import { useMemo } from "react";

export function Particles() {
  const items = useMemo(
    () =>
      Array.from({ length: 38 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        duration: 9 + Math.random() * 12,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 160,
        petal: Math.random() < 0.3,
        scale: 0.7 + Math.random() * 0.9,
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {items.map((p) => (
        <span
          key={p.id}
          className={`particle ${p.petal ? "petal" : "ash"}`}
          style={
            {
              left: `${p.left}%`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift": `${p.drift}px`,
              transform: `scale(${p.scale})`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Kosogłos-serce: ptak ze skrzydłami i sercem, w złotym kole. */
export function Emblem({ size = 120, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className={className} role="img" aria-label="Kosogłos z sercem">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5d98a" />
          <stop offset="0.6" stopColor="#d9a93f" />
          <stop offset="1" stopColor="#8f6317" />
        </linearGradient>
        <linearGradient id="heart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6b4c4" />
          <stop offset="1" stopColor="#c8294d" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="56" fill="#0b090b" stroke="url(#gold)" strokeWidth="4" />
      <circle cx="60" cy="60" r="49" fill="none" stroke="url(#gold)" strokeWidth="1" opacity="0.6" />
      {/* skrzydła */}
      <path d="M50 52 C 36 28, 18 32, 10 48 C 26 44, 34 52, 46 62 Z" fill="url(#gold)" />
      <path d="M70 52 C 84 28, 102 32, 110 48 C 94 44, 86 52, 74 62 Z" fill="url(#gold)" />
      <path d="M46 56 C 34 42, 24 44, 20 50" fill="none" stroke="#0b090b" strokeWidth="1.4" opacity="0.5" />
      <path d="M74 56 C 86 42, 96 44, 100 50" fill="none" stroke="#0b090b" strokeWidth="1.4" opacity="0.5" />
      {/* serce-ciało */}
      <path d="M60 94 C 28 70, 34 42, 52 44 C 58 45, 60 50, 60 50 C 60 50, 62 45, 68 44 C 86 42, 92 70, 60 94 Z" fill="url(#heart)" />
      {/* strzała */}
      <line x1="26" y1="98" x2="98" y2="26" stroke="url(#gold)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M98 26 L88 28 L96 36 Z" fill="url(#gold)" />
      <path d="M26 98 L30 90 L34 94 Z" fill="url(#gold)" />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex items-center gap-3 text-gold/70 my-4" aria-hidden>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/50 to-gold/10" />
      <span className="text-rose text-sm">❦</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/50 to-gold/10" />
    </div>
  );
}
