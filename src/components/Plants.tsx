export function Cloud({ className = "" }: { className?: string }) {
  return (
    <span className={`cloud ${className}`} aria-hidden="true">
      <svg viewBox="0 0 320 140" width="280" height="122">
        <ellipse cx="128" cy="84" rx="86" ry="38" fill="#fffaf4" />
        <ellipse cx="198" cy="76" rx="74" ry="44" fill="#fffaf4" />
        <ellipse cx="86" cy="90" rx="52" ry="30" fill="#fff8f1" />
        <ellipse cx="168" cy="62" rx="48" ry="32" fill="#fffdfb" />
        <ellipse cx="230" cy="88" rx="46" ry="26" fill="#f8f1e6" />
      </svg>
    </span>
  );
}

export function PottedPlant() {
  return (
    <span className="potted" aria-hidden="true">
      <svg viewBox="0 0 170 230" width="86" height="116">
        <g className="leaves">
          <path d="M78 128 C74 78 66 36 80 8 C86 42 88 86 84 128Z" fill="#8a9a6a" />
          <path d="M96 130 C108 72 124 34 136 10 C122 48 112 92 100 130Z" fill="#a3b184" />
          <path d="M64 130 C50 78 34 42 24 16 C42 50 56 94 70 130Z" fill="#73845a" />
          <path d="M86 128 C90 86 98 52 112 28 C100 58 94 92 90 128Z" fill="#93a474" />
        </g>
        <path d="M40 128 H130 L118 206 H52 Z" fill="#c46a45" />
        <path d="M36 122 H134 V134 H36 Z" fill="#a85638" />
        <ellipse cx="85" cy="128" rx="40" ry="7" fill="#5c4636" />
      </svg>
    </span>
  );
}
