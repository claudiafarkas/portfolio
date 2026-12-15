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
