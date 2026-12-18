/** Small cricket illustrations used as decoration. All are aria-hidden. */

export function CricketBall({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <radialGradient id="ball-shade" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="60%" stopColor="#b91c1c" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
      </defs>
      <circle cx="16" cy="16" r="15" fill="url(#ball-shade)" />
      {/* Seam */}
      <path d="M9 3.5C13 9 13 23 9 28.5" fill="none" stroke="#fde2e2" strokeWidth="1.4" />
      <path d="M23 3.5C19 9 19 23 23 28.5" fill="none" stroke="#fde2e2" strokeWidth="1.4" />
      <path
        d="M10.6 7l1.6.6M11.6 10.4l1.7.3M12.1 14l1.7.1M12.1 18l1.7-.1M11.6 21.6l1.7-.3M10.6 25l1.6-.6M21.4 7l-1.6.6M20.4 10.4l-1.7.3M19.9 14l-1.7.1M19.9 18l-1.7-.1M20.4 21.6l-1.7-.3M21.4 25l-1.6-.6"
        stroke="#fde2e2"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <ellipse cx="11" cy="9" rx="4" ry="2.5" fill="#fff" opacity="0.18" />
    </svg>
  );
}

export function Stumps({ className = 'h-16 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden fill="currentColor">
      {/* Bails */}
      <rect x="6" y="4" width="17" height="3" rx="1.5" />
      <rect x="25" y="4" width="17" height="3" rx="1.5" />
      {/* Stumps */}
      <rect x="7" y="9" width="4" height="55" rx="2" />
      <rect x="22" y="9" width="4" height="55" rx="2" />
      <rect x="37" y="9" width="4" height="55" rx="2" />
    </svg>
  );
}

/** Top-down ground: turf stripes, boundary rope, pitch with creases and stumps */
export function GroundIllustration({ className = '' }: { className?: string }) {
  const stripes = Array.from({ length: 12 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <clipPath id="ground-clip">
          <circle cx="200" cy="200" r="196" />
        </clipPath>
        <radialGradient id="ground-light" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath="url(#ground-clip)">
        <rect width="400" height="400" fill="#15803d" />
        {stripes.map((i) => (
          <rect key={i} x={i * 34} y="0" width="17" height="400" fill="#166534" opacity="0.55" />
        ))}
        <rect width="400" height="400" fill="url(#ground-light)" />
      </g>
      {/* Boundary rope */}
      <circle cx="200" cy="200" r="184" fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
      {/* 30-yard circle */}
      <circle cx="200" cy="200" r="118" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 6" />
      {/* Pitch */}
      <rect x="182" y="96" width="36" height="208" rx="3" fill="#d6b77a" />
      <rect x="182" y="96" width="36" height="208" rx="3" fill="none" stroke="#b8955a" strokeWidth="1" />
      {/* Creases */}
      <path d="M172 118h56M172 282h56M182 108h36M182 292h36" stroke="#fff" strokeWidth="1.6" />
      <path d="M186 100v18M214 100v18M186 282v18M214 282v18" stroke="#fff" strokeWidth="1.2" />
      {/* Stumps at each end */}
      <path d="M195 110h10M195 290h10" stroke="#7c2d12" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
