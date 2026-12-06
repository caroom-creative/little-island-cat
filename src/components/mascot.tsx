const LINE = "#1F6B5E";
const FUR = "#FFD43B";
const FUR_DEEP = "#F5C400";
const SHINE = "#FFF6B0";

export function IslandCat({
  className,
  waving = false,
}: {
  className?: string;
  waving?: boolean;
}) {
  return (
    <svg viewBox="0 0 120 128" className={className} aria-hidden>
      <ellipse cx="60" cy="118" rx="30" ry="7" fill="#073D36" opacity="0.1" />
      <ellipse cx="60" cy="98" rx="34" ry="22" fill={FUR_DEEP} />
      <ellipse cx="60" cy="94" rx="32" ry="22" fill={FUR} />
      <ellipse
        className={waving ? "origin-[92px_88px] animate-wave" : undefined}
        cx="94"
        cy="90"
        rx="11"
        ry="15"
        fill={FUR}
        stroke={LINE}
        strokeWidth="2.4"
      />
      <ellipse cx="48" cy="108" rx="9" ry="6.5" fill={FUR_DEEP} stroke={LINE} strokeWidth="2.2" />
      <ellipse cx="72" cy="108" rx="9" ry="6.5" fill={FUR_DEEP} stroke={LINE} strokeWidth="2.2" />
      <path d="M28 40 L18 10 Q40 20 44 42 Z" fill={FUR} stroke={LINE} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M30 28 Q34 22 40 28" fill="#F8C6AE" />
      <path d="M92 40 L102 10 Q80 20 76 42 Z" fill={FUR} stroke={LINE} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M90 28 Q86 22 80 28" fill="#F8C6AE" />
      <circle cx="60" cy="56" r="38" fill={FUR} stroke={LINE} strokeWidth="2.8" />
      <ellipse cx="48" cy="38" rx="16" ry="10" fill={SHINE} opacity="0.7" />
      <ellipse cx="60" cy="70" rx="22" ry="14" fill={SHINE} />
      <circle cx="46" cy="54" r="11" fill="#fff" />
      <circle cx="74" cy="54" r="11" fill="#fff" />
      <circle cx="47" cy="56" r="6" fill="#073D36" />
      <circle cx="75" cy="56" r="6" fill="#073D36" />
      <circle cx="49.5" cy="53.5" r="2.2" fill="#fff" />
      <circle cx="77.5" cy="53.5" r="2.2" fill="#fff" />
      <ellipse cx="36" cy="66" rx="7" ry="4" fill="#F8C6AE" />
      <ellipse cx="84" cy="66" rx="7" ry="4" fill="#F8C6AE" />
      <ellipse cx="60" cy="68" rx="5" ry="3.5" fill="#FF7628" />
      <path d="M52 76 Q60 84 68 76" fill="none" stroke={LINE} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="40" y="86" width="40" height="11" rx="6" fill="#21BCEB" />
      <circle cx="60" cy="91" r="9" fill="#FFF9D6" stroke={LINE} strokeWidth="2.2" />
      <text x="60" y="95" textAnchor="middle" fontSize="11" fontWeight="800" fill="#073D36">
        字
      </text>
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} role="img" aria-label="繁字貓島 Little Island Cat">
      <circle cx="64" cy="66" r="58" fill="#A8DFF7" />
      <circle cx="64" cy="64" r="56" fill="#FFD43B" />
      <circle cx="64" cy="64" r="56" fill="none" stroke="#fff" strokeWidth="5" opacity="0.55" />
      <ellipse cx="48" cy="42" rx="22" ry="12" fill="#FFF6B0" opacity="0.8" />
      <path d="M36 48 L26 16 Q50 28 52 50 Z" fill={FUR} stroke={LINE} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M38 38 Q42 30 48 38" fill="#F8C6AE" />
      <path d="M92 48 L102 16 Q78 28 76 50 Z" fill={FUR} stroke={LINE} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M90 38 Q86 30 80 38" fill="#F8C6AE" />
      <circle cx="64" cy="70" r="36" fill={FUR} stroke={LINE} strokeWidth="2.6" />
      <ellipse cx="64" cy="82" rx="20" ry="12" fill={SHINE} />
      <circle cx="50" cy="66" r="10" fill="#fff" />
      <circle cx="78" cy="66" r="10" fill="#fff" />
      <circle cx="51" cy="68" r="5.4" fill="#073D36" />
      <circle cx="79" cy="68" r="5.4" fill="#073D36" />
      <circle cx="53" cy="65" r="2" fill="#fff" />
      <circle cx="81" cy="65" r="2" fill="#fff" />
      <ellipse cx="42" cy="78" rx="6" ry="3.5" fill="#F8C6AE" />
      <ellipse cx="86" cy="78" rx="6" ry="3.5" fill="#F8C6AE" />
      <ellipse cx="64" cy="80" rx="4.5" ry="3" fill="#FF7628" />
      <path d="M56 88 Q64 96 72 88" fill="none" stroke={LINE} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function BrandLockup({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <LogoMark className={compact ? "h-11 w-11" : "h-14 w-14"} />
      <span className="leading-tight">
        <span className="block font-extrabold tracking-tight text-ink" style={{ fontSize: compact ? "1.15rem" : "1.55rem" }}>
          繁字貓島
        </span>
        {!compact ? (
          <span className="hidden font-heading text-xs font-bold text-mute sm:block">Little Island Cat</span>
        ) : (
          <span className="hidden font-heading text-[11px] font-bold text-mute sm:block">littleislandcat.com</span>
        )}
      </span>
    </span>
  );
}
