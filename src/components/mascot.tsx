const LINE = "#2A1F14";

export function IslandCat({
  className,
  waving = false,
}: {
  className?: string;
  waving?: boolean;
}) {
  return (
    <svg viewBox="0 0 120 128" className={className} aria-hidden>
      <ellipse cx="60" cy="118" rx="28" ry="6" fill="#2A1F14" opacity="0.12" />
      <ellipse cx="60" cy="96" rx="32" ry="22" fill="#FFD34E" stroke={LINE} strokeWidth="5" />
      <ellipse
        className={waving ? "origin-[92px_88px] animate-wave" : undefined}
        cx="94"
        cy="92"
        rx="10"
        ry="14"
        fill="#FFC107"
        stroke={LINE}
        strokeWidth="4"
      />
      <ellipse cx="48" cy="108" rx="8" ry="6" fill="#FFC107" stroke={LINE} strokeWidth="4" />
      <ellipse cx="72" cy="108" rx="8" ry="6" fill="#FFC107" stroke={LINE} strokeWidth="4" />
      <path
        d="M28 38 L18 8 Q40 18 44 40 Z"
        fill="#FFD34E"
        stroke={LINE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M30 28 Q34 22 40 28" fill="#FF8FAB" />
      <path
        d="M92 38 L102 8 Q80 18 76 40 Z"
        fill="#FFD34E"
        stroke={LINE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M90 28 Q86 22 80 28" fill="#FF8FAB" />
      <circle cx="60" cy="58" r="38" fill="#FFD34E" stroke={LINE} strokeWidth="5" />
      <ellipse cx="60" cy="70" rx="22" ry="14" fill="#FFE99A" />
      <circle cx="46" cy="54" r="11" fill="#fff" stroke={LINE} strokeWidth="3.5" />
      <circle cx="74" cy="54" r="11" fill="#fff" stroke={LINE} strokeWidth="3.5" />
      <circle cx="47" cy="56" r="6" fill="#2A1F14" />
      <circle cx="75" cy="56" r="6" fill="#2A1F14" />
      <circle cx="49.5" cy="53.5" r="2.2" fill="#fff" />
      <circle cx="77.5" cy="53.5" r="2.2" fill="#fff" />
      <ellipse cx="36" cy="66" rx="7" ry="4" fill="#FF8FAB" opacity="0.9" />
      <ellipse cx="84" cy="66" rx="7" ry="4" fill="#FF8FAB" opacity="0.9" />
      <ellipse cx="60" cy="68" rx="5" ry="3.5" fill="#F08A5D" stroke={LINE} strokeWidth="2" />
      <path d="M52 76 Q60 84 68 76" fill="none" stroke={LINE} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M42 70 Q36 72 32 68 M78 70 Q84 72 88 68" fill="none" stroke={LINE} strokeWidth="2.4" strokeLinecap="round" />
      <rect x="40" y="86" width="40" height="10" rx="5" fill="#2EC4B6" stroke={LINE} strokeWidth="3.5" />
      <circle cx="60" cy="91" r="9" fill="#FFF4C2" stroke={LINE} strokeWidth="3.5" />
      <text x="60" y="95" textAnchor="middle" fontSize="11" fontWeight="800" fill="#2A1F14">
        字
      </text>
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 128" className={className} role="img" aria-label="繁字貓島 Little Island Cat">
      <circle cx="64" cy="64" r="60" fill="#2EC4B6" stroke={LINE} strokeWidth="6" />
      <circle cx="64" cy="64" r="50" fill="#FFE566" stroke={LINE} strokeWidth="5" />
      <path
        d="M36 48 L26 16 Q50 28 52 50 Z"
        fill="#FFD34E"
        stroke={LINE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M38 38 Q42 30 48 38" fill="#FF8FAB" />
      <path
        d="M92 48 L102 16 Q78 28 76 50 Z"
        fill="#FFD34E"
        stroke={LINE}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M90 38 Q86 30 80 38" fill="#FF8FAB" />
      <circle cx="64" cy="70" r="36" fill="#FFD34E" stroke={LINE} strokeWidth="5" />
      <ellipse cx="64" cy="82" rx="20" ry="12" fill="#FFE99A" />
      <circle cx="50" cy="66" r="10" fill="#fff" stroke={LINE} strokeWidth="3.2" />
      <circle cx="78" cy="66" r="10" fill="#fff" stroke={LINE} strokeWidth="3.2" />
      <circle cx="51" cy="68" r="5.4" fill="#2A1F14" />
      <circle cx="79" cy="68" r="5.4" fill="#2A1F14" />
      <circle cx="53" cy="65" r="2" fill="#fff" />
      <circle cx="81" cy="65" r="2" fill="#fff" />
      <ellipse cx="42" cy="78" rx="6" ry="3.5" fill="#FF8FAB" />
      <ellipse cx="86" cy="78" rx="6" ry="3.5" fill="#FF8FAB" />
      <ellipse cx="64" cy="80" rx="4.5" ry="3" fill="#F08A5D" stroke={LINE} strokeWidth="1.8" />
      <path d="M56 88 Q64 96 72 88" fill="none" stroke={LINE} strokeWidth="3" strokeLinecap="round" />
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
        <span className="block font-black tracking-tight text-teal-950" style={{ fontSize: compact ? "1.15rem" : "1.55rem" }}>
          繁字貓島
        </span>
        {!compact ? (
          <span className="hidden text-xs font-bold text-teal-700 sm:block">Little Island Cat</span>
        ) : (
          <span className="hidden text-[11px] font-bold text-teal-700 sm:block">littleislandcat.com</span>
        )}
      </span>
    </span>
  );
}
