import type { CSSProperties } from "react";
import { CHARACTERS } from "@/data/characters";
import { publicBasePath } from "@/lib/audio";
import { cn } from "@/lib/utils";

function pictographSrc(char: string) {
  const lesson = CHARACTERS.find((c) => c.char === char);
  return `${publicBasePath()}/pictographs/${encodeURIComponent(lesson?.id ?? char)}.png`;
}

export function Pictograph({
  char,
  className,
  style,
}: {
  char: string;
  className?: string;
  style?: CSSProperties;
}) {
  const lesson = CHARACTERS.find((c) => c.char === char);
  const alt = lesson ? `象形圖「${lesson.char}」，${lesson.english}` : `象形圖「${char}」`;
  return (
    <img
      src={pictographSrc(char)}
      alt={alt}
      draggable={false}
      className={cn("aspect-square w-full rounded-[1.75rem] object-cover", className)}
      style={style}
    />
  );
}

export function BronzeGlyph({ char, className }: { char: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`古文字「${char}」`}>
      <rect x="8" y="12" width="184" height="180" rx="52" fill="#073D36" opacity="0.08" />
      <rect x="4" y="4" width="192" height="192" rx="50" fill="#8B5A32" />
      <rect x="4" y="4" width="192" height="192" rx="50" fill="none" stroke="#fff" strokeWidth="5" opacity="0.35" />
      <ellipse cx="78" cy="36" rx="54" ry="22" fill="#fff" opacity="0.18" />
      <text x="100" y="132" textAnchor="middle" fontSize="108" fill="#FFF09A" fontFamily="serif">
        {char}
      </text>
    </svg>
  );
}
