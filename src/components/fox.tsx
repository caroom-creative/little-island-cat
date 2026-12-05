export function Fox({ className, waving = false }: { className?: string; waving?: boolean }) {
  return (
    <svg viewBox="0 0 80 88" className={className} aria-hidden>
      <ellipse cx="40" cy="80" rx="18" ry="5" fill="#0f766e" opacity="0.18" />
      <path d="M18 34 L8 8 L28 22 Z" fill="#ea580c" />
      <path d="M62 34 L72 8 L52 22 Z" fill="#ea580c" />
      <path d="M18 34 L8 8 L22 26 Z" fill="#fed7aa" />
      <path d="M62 34 L72 8 L58 26 Z" fill="#fed7aa" />
      <ellipse cx="40" cy="46" rx="22" ry="24" fill="#f97316" />
      <ellipse cx="40" cy="54" rx="14" ry="12" fill="#ffedd5" />
      <circle cx="32" cy="42" r="3.2" fill="#1c1917" />
      <circle cx="48" cy="42" r="3.2" fill="#1c1917" />
      <circle cx="33.2" cy="41" r="1" fill="#fff" />
      <circle cx="49.2" cy="41" r="1" fill="#fff" />
      <ellipse cx="40" cy="50" rx="3.4" ry="2.4" fill="#9a3412" />
      <path d="M36 56 Q40 60 44 56" stroke="#9a3412" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path
        className={waving ? "origin-[58px_62px] animate-wave" : undefined}
        d="M58 58 Q74 50 70 68 Q62 62 58 64"
        fill="#f97316"
      />
      <path d="M22 70 Q40 84 58 70 Q52 78 40 80 Q28 78 22 70" fill="#c2410c" />
      <circle cx="56" cy="18" r="6" fill="#5eead4" />
      <path d="M56 12 L56 8 M53 14 L50 11 M59 14 L62 11" stroke="#0f766e" strokeWidth="1.4" />
    </svg>
  );
}
