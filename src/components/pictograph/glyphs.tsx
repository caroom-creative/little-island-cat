import type { CSSProperties, ReactNode } from "react";

function Frame({
  children,
  bg,
  className,
}: {
  children: ReactNode;
  bg: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img">
      <rect width="200" height="200" rx="28" fill={bg} />
      {children}
    </svg>
  );
}

const Child = ({ x = 86, y = 108, flip = false }: { x?: number; y?: number; flip?: boolean }) => (
  <g transform={`translate(${x} ${y}) ${flip ? "scale(-1,1) translate(-28,0)" : ""}`}>
    <circle cx="14" cy="10" r="10" fill="#fbbf24" />
    <circle cx="11" cy="9" r="1.4" fill="#1c1917" />
    <circle cx="17" cy="9" r="1.4" fill="#1c1917" />
    <path d="M10 13 Q14 16 18 13" stroke="#b45309" fill="none" strokeWidth="1.2" />
    <path d="M6 22 Q14 20 22 22 L24 44 L4 44 Z" fill="#14b8a6" />
    <path d="M8 44 L8 58 L12 58 L12 44" fill="#0f766e" />
    <path d="M16 44 L16 58 L20 58 L20 44" fill="#0f766e" />
  </g>
);

export function Pictograph({
  char,
  className,
  style,
}: {
  char: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {glyph(char)}
    </div>
  );
}

function glyph(char: string) {
  switch (char) {
    case "日":
      return (
        <Frame bg="#fef3c7">
          <circle className="animate-rise origin-center" cx="100" cy="92" r="46" fill="#f59e0b" />
          <circle cx="100" cy="92" r="28" fill="#fde68a" />
          <rect x="20" y="150" width="160" height="18" rx="6" fill="#fcd34d" />
        </Frame>
      );
    case "月":
      return (
        <Frame bg="#1e1b4b">
          <circle cx="70" cy="60" r="3" fill="#e0e7ff" />
          <circle cx="150" cy="40" r="2" fill="#e0e7ff" />
          <circle cx="40" cy="120" r="2.4" fill="#c7d2fe" />
          <path className="animate-glow" d="M128 40 A52 52 0 1 0 128 160 A40 40 0 1 1 128 40 Z" fill="#fde68a" />
        </Frame>
      );
    case "山":
      return (
        <Frame bg="#dbeafe">
          <path d="M20 160 L70 70 L100 120 L130 50 L180 160 Z" fill="#0f766e" />
          <path d="M70 70 L88 96 L62 96 Z" fill="#ecfeff" />
          <path d="M130 50 L142 72 L118 72 Z" fill="#ecfeff" />
          <rect x="0" y="158" width="200" height="42" fill="#86efac" />
        </Frame>
      );
    case "水":
      return (
        <Frame bg="#e0f2fe">
          <path d="M20 70 Q70 40 100 80 Q130 120 180 90 L180 180 L20 180 Z" fill="#38bdf8" />
          <ellipse className="animate-drip" cx="70" cy="48" rx="10" ry="16" fill="#7dd3fc" />
          <ellipse className="animate-drip" cx="118" cy="36" rx="8" ry="14" fill="#bae6fd" style={{ animationDelay: "0.4s" }} />
          <path d="M40 110 Q70 124 100 110 Q130 96 160 114" stroke="#0369a1" fill="none" strokeWidth="6" strokeLinecap="round" />
        </Frame>
      );
    case "火":
      return (
        <Frame bg="#431407">
          <path className="animate-flicker origin-[100px_150px]" d="M100 40 Q70 90 78 130 Q50 110 60 150 Q90 180 100 170 Q110 180 140 150 Q150 110 122 130 Q130 90 100 40 Z" fill="#f97316" />
          <path className="animate-flicker origin-[100px_150px]" d="M100 80 Q88 110 92 140 Q100 155 108 140 Q112 110 100 80 Z" fill="#fde68a" style={{ animationDelay: "0.2s" }} />
        </Frame>
      );
    case "木":
      return (
        <Frame bg="#ecfccb">
          <rect x="92" y="88" width="16" height="72" fill="#92400e" />
          <ellipse cx="100" cy="78" rx="54" ry="40" fill="#16a34a" />
          <ellipse cx="100" cy="62" rx="34" ry="24" fill="#4ade80" />
          <path d="M70 160 L100 104 L130 160" stroke="#92400e" strokeWidth="6" fill="none" />
        </Frame>
      );
    case "田":
      return (
        <Frame bg="#fef9c3">
          <rect x="30" y="40" width="140" height="120" rx="8" fill="#65a30d" stroke="#3f6212" strokeWidth="8" />
          <path d="M100 40 V160 M30 100 H170" stroke="#3f6212" strokeWidth="8" />
          <path d="M40 70 Q60 60 80 72" stroke="#a3e635" fill="none" strokeWidth="4" />
          <path d="M120 118 Q140 108 160 122" stroke="#a3e635" fill="none" strokeWidth="4" />
        </Frame>
      );
    case "雨":
      return (
        <Frame bg="#94a3b8">
          <ellipse cx="100" cy="52" rx="62" ry="28" fill="#e2e8f0" />
          <ellipse cx="70" cy="48" rx="28" ry="18" fill="#f8fafc" />
          <g className="animate-rain" stroke="#1d4ed8" strokeWidth="6" strokeLinecap="round">
            <path d="M50 90 l-8 28" />
            <path d="M80 96 l-8 32" />
            <path d="M110 90 l-8 30" />
            <path d="M140 98 l-8 28" />
            <path d="M65 130 l-6 22" />
            <path d="M125 128 l-6 24" />
          </g>
        </Frame>
      );
    case "石":
      return (
        <Frame bg="#e2e8f0">
          <path d="M40 130 L70 70 L130 62 L168 120 L140 160 L50 158 Z" fill="#78716c" />
          <path d="M70 70 L110 88 L130 62" fill="#a8a29e" />
          <ellipse cx="90" cy="120" rx="18" ry="10" fill="#57534e" opacity="0.35" />
        </Frame>
      );
    case "川":
      return (
        <Frame bg="#ecfeff">
          <path className="animate-flow" d="M40 20 Q58 70 40 120 Q22 170 44 190" stroke="#0284c7" strokeWidth="14" fill="none" strokeLinecap="round" />
          <path className="animate-flow" d="M100 16 Q118 80 96 130 Q80 180 104 192" stroke="#38bdf8" strokeWidth="14" fill="none" strokeLinecap="round" style={{ animationDelay: "0.3s" }} />
          <path className="animate-flow" d="M158 22 Q140 80 160 130 Q176 176 150 192" stroke="#0ea5e9" strokeWidth="14" fill="none" strokeLinecap="round" style={{ animationDelay: "0.6s" }} />
        </Frame>
      );
    case "人":
      return (
        <Frame bg="#ffe4e6">
          <circle cx="100" cy="48" r="22" fill="#fbbf24" />
          <path d="M100 70 L100 118" stroke="#e11d48" strokeWidth="10" strokeLinecap="round" />
          <path d="M100 88 L58 120" stroke="#e11d48" strokeWidth="10" strokeLinecap="round" />
          <path d="M100 88 L142 120" stroke="#e11d48" strokeWidth="10" strokeLinecap="round" />
          <path d="M100 118 L72 170" stroke="#9f1239" strokeWidth="10" strokeLinecap="round" />
          <path d="M100 118 L128 170" stroke="#9f1239" strokeWidth="10" strokeLinecap="round" />
        </Frame>
      );
    case "口":
      return (
        <Frame bg="#fce7f3">
          <ellipse cx="100" cy="108" rx="54" ry="46" fill="#fda4af" />
          <ellipse className="animate-mouth" cx="100" cy="118" rx="32" ry="18" fill="#9f1239" />
          <ellipse cx="100" cy="124" rx="18" ry="8" fill="#fb7185" />
          <circle cx="78" cy="88" r="6" fill="#fff" />
          <circle cx="122" cy="88" r="6" fill="#fff" />
        </Frame>
      );
    case "目":
      return (
        <Frame bg="#eef2ff">
          <ellipse cx="100" cy="100" rx="70" ry="42" fill="#fff" stroke="#1e1b4b" strokeWidth="8" />
          <circle className="animate-blink" cx="100" cy="100" r="22" fill="#0f766e" />
          <circle cx="108" cy="92" r="8" fill="#ecfeff" />
          <circle cx="100" cy="100" r="8" fill="#042f2e" />
        </Frame>
      );
    case "手":
      return (
        <Frame bg="#ffedd5">
          <g className="animate-wave origin-[100px_140px]">
            <rect x="88" y="110" width="24" height="50" rx="10" fill="#fbbf24" />
            <rect x="48" y="48" width="18" height="64" rx="9" fill="#f59e0b" transform="rotate(-18 57 80)" />
            <rect x="72" y="32" width="18" height="70" rx="9" fill="#f59e0b" />
            <rect x="96" y="24" width="18" height="74" rx="9" fill="#d97706" />
            <rect x="120" y="36" width="18" height="66" rx="9" fill="#f59e0b" />
            <rect x="140" y="58" width="18" height="50" rx="9" fill="#f59e0b" transform="rotate(20 149 83)" />
          </g>
        </Frame>
      );
    case "耳":
      return (
        <Frame bg="#fae8ff">
          <path d="M70 40 Q40 100 72 168 Q88 150 86 100 Q88 60 110 48 Q90 30 70 40 Z" fill="#f9a8d4" stroke="#be185d" strokeWidth="6" />
          <path d="M86 70 Q70 100 90 140" stroke="#be185d" fill="none" strokeWidth="5" />
          <circle cx="78" cy="100" r="8" fill="#fb7185" />
        </Frame>
      );
    case "心":
      return (
        <Frame bg="#ffe4e6">
          <path className="animate-glow" d="M100 168 C20 100 36 40 100 78 C164 40 180 100 100 168 Z" fill="#e11d48" />
          <path d="M70 86 Q100 70 110 96" fill="#fda4af" />
        </Frame>
      );
    case "足":
      return (
        <Frame bg="#ccfbf1">
          <ellipse cx="118" cy="142" rx="50" ry="28" fill="#f59e0b" />
          <rect x="78" y="48" width="28" height="90" rx="14" fill="#fbbf24" />
          <circle cx="78" cy="138" r="10" fill="#fde68a" />
          <circle cx="100" cy="150" r="9" fill="#fde68a" />
          <circle cx="124" cy="154" r="9" fill="#fde68a" />
          <circle cx="148" cy="146" r="8" fill="#fde68a" />
        </Frame>
      );
    case "牙":
      return (
        <Frame bg="#f8fafc">
          <path d="M30 70 Q100 20 170 70 L170 90 Q100 50 30 90 Z" fill="#fda4af" />
          <path d="M30 130 Q100 180 170 130 L170 110 Q100 150 30 110 Z" fill="#fda4af" />
          <g fill="#fff" stroke="#94a3b8" strokeWidth="2">
            <rect x="55" y="72" width="22" height="36" rx="6" />
            <rect x="89" y="64" width="22" height="40" rx="6" />
            <rect x="123" y="72" width="22" height="36" rx="6" />
          </g>
        </Frame>
      );
    case "毛":
      return (
        <Frame bg="#fef3c7">
          <path d="M100 170 C40 140 50 40 100 30 C150 40 160 140 100 170 Z" fill="#fdba74" />
          <g stroke="#c2410c" strokeWidth="5" fill="none" strokeLinecap="round">
            <path className="animate-wave origin-[100px_40px]" d="M70 50 Q60 20 80 18" />
            <path className="animate-wave origin-[100px_30px]" d="M100 32 Q100 8 118 16" />
            <path className="animate-wave origin-[120px_40px]" d="M128 48 Q150 18 140 14" />
          </g>
        </Frame>
      );
    case "首":
      return (
        <Frame bg="#fde68a">
          <path d="M55 70 Q70 28 100 24 Q130 28 145 70" fill="#78350f" />
          <circle cx="100" cy="108" r="46" fill="#fbbf24" />
          <circle cx="84" cy="100" r="5" fill="#1c1917" />
          <circle cx="116" cy="100" r="5" fill="#1c1917" />
          <path d="M88 124 Q100 134 112 124" stroke="#b45309" fill="none" strokeWidth="3" />
        </Frame>
      );
    case "魚":
      return (
        <Frame bg="#e0f2fe">
          <g className="animate-swim">
            <ellipse cx="108" cy="100" rx="50" ry="28" fill="#0ea5e9" />
            <path d="M58 100 L28 78 L34 100 L28 122 Z" fill="#0369a1" />
            <circle cx="138" cy="92" r="6" fill="#082f49" />
            <path d="M100 78 Q108 64 122 78" fill="#7dd3fc" />
            <path d="M90 112 Q110 128 128 112" stroke="#0369a1" fill="none" strokeWidth="3" />
          </g>
        </Frame>
      );
    case "鳥":
      return (
        <Frame bg="#e0f2fe">
          <g className="animate-flap origin-[100px_110px]">
            <ellipse cx="108" cy="118" rx="36" ry="22" fill="#f97316" />
            <circle cx="142" cy="100" r="18" fill="#fb923c" />
            <path d="M158 100 L178 96 L158 108 Z" fill="#f59e0b" />
            <circle cx="148" cy="96" r="3" fill="#1c1917" />
            <path d="M70 110 Q30 70 86 96" fill="#fdba74" />
            <path d="M70 122 Q28 150 88 128" fill="#fdba74" />
            <path d="M120 138 L112 158 M128 140 L132 160" stroke="#78350f" strokeWidth="4" />
          </g>
        </Frame>
      );
    case "馬":
      return (
        <Frame bg="#dcfce7">
          <ellipse cx="110" cy="118" rx="48" ry="26" fill="#92400e" />
          <path d="M70 110 L48 70 L62 70 L86 104" fill="#78350f" />
          <path d="M150 104 L176 86 L170 110 Z" fill="#a16207" />
          <path d="M78 140 L74 168 M96 144 L96 170 M124 144 L126 170 M142 140 L148 166" stroke="#78350f" strokeWidth="6" />
          <path className="animate-wave origin-[60px_80px]" d="M58 78 Q40 60 70 50" stroke="#fbbf24" strokeWidth="6" fill="none" />
        </Frame>
      );
    case "羊":
      return (
        <Frame bg="#f0fdf4">
          <ellipse cx="100" cy="128" rx="50" ry="32" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
          <circle cx="100" cy="78" r="28" fill="#fff" stroke="#cbd5e1" strokeWidth="4" />
          <path d="M78 58 Q64 28 92 48" stroke="#a8a29e" strokeWidth="8" fill="none" />
          <path d="M122 58 Q136 28 108 48" stroke="#a8a29e" strokeWidth="8" fill="none" />
          <circle cx="90" cy="78" r="4" fill="#1c1917" />
          <circle cx="110" cy="78" r="4" fill="#1c1917" />
        </Frame>
      );
    case "牛":
      return (
        <Frame bg="#fef3c7">
          <ellipse cx="108" cy="124" rx="52" ry="30" fill="#78716c" />
          <circle cx="156" cy="100" r="22" fill="#57534e" />
          <path d="M140 84 Q128 48 158 58" stroke="#44403c" strokeWidth="8" fill="none" />
          <path d="M168 84 Q186 46 178 78" stroke="#44403c" strokeWidth="8" fill="none" />
          <circle cx="162" cy="96" r="3" fill="#fef3c7" />
          <path d="M70 148 L64 176 M90 152 L88 178 M124 152 L128 178 M146 146 L154 174" stroke="#44403c" strokeWidth="6" />
        </Frame>
      );
    case "蟲":
      return (
        <Frame bg="#dcfce7">
          <ellipse cx="70" cy="110" rx="18" ry="16" fill="#65a30d" />
          <ellipse cx="104" cy="110" rx="18" ry="16" fill="#84cc16" />
          <ellipse cx="138" cy="110" rx="18" ry="16" fill="#65a30d" />
          <path d="M54 100 L40 80 M54 120 L38 136" stroke="#3f6212" strokeWidth="4" />
          <circle cx="64" cy="104" r="3" fill="#14532d" />
          <circle cx="72" cy="104" r="3" fill="#14532d" />
        </Frame>
      );
    case "龜":
      return (
        <Frame bg="#ccfbf1">
          <ellipse cx="108" cy="108" rx="52" ry="40" fill="#166534" />
          <path d="M80 88 L108 70 L136 88 L136 128 L108 146 L80 128 Z" fill="#4ade80" stroke="#14532d" strokeWidth="4" />
          <path d="M108 70 V146 M80 108 H136" stroke="#14532d" strokeWidth="3" />
          <ellipse cx="48" cy="108" rx="16" ry="12" fill="#166534" />
          <circle cx="40" cy="104" r="3" fill="#ecfeff" />
        </Frame>
      );
    case "鹿":
      return (
        <Frame bg="#ecfccb">
          <ellipse cx="110" cy="128" rx="44" ry="24" fill="#b45309" />
          <circle cx="150" cy="100" r="18" fill="#c2410c" />
          <path d="M142 86 L128 48 L148 64 L160 40 L168 86" stroke="#78350f" strokeWidth="5" fill="none" />
          <path d="M80 148 L74 176 M98 152 L96 178 M124 152 L128 178 M140 148 L150 174" stroke="#7c2d12" strokeWidth="5" />
          <circle cx="156" cy="96" r="3" fill="#1c1917" />
        </Frame>
      );
    case "犬":
      return (
        <Frame bg="#ffedd5">
          <ellipse cx="108" cy="124" rx="46" ry="26" fill="#a16207" />
          <circle cx="148" cy="102" r="20" fill="#92400e" />
          <path d="M138 88 L128 62 L148 80" fill="#78350f" />
          <path className="animate-wave origin-[70px_120px]" d="M62 120 Q40 100 58 150" fill="#b45309" />
          <circle cx="154" cy="98" r="3" fill="#1c1917" />
          <path d="M78 148 L70 176 M98 152 L96 178 M122 152 L126 178 M140 146 L150 174" stroke="#78350f" strokeWidth="5" />
        </Frame>
      );
    case "象":
      return (
        <Frame bg="#e2e8f0">
          <ellipse cx="108" cy="118" rx="50" ry="32" fill="#94a3b8" />
          <circle cx="150" cy="96" r="24" fill="#64748b" />
          <path className="animate-drip origin-[160px_110px]" d="M168 110 Q196 150 150 168 Q176 140 164 118" fill="#475569" />
          <path d="M70 148 L62 176 M92 154 L88 178 M124 154 L128 178 M146 148 L156 176" stroke="#334155" strokeWidth="7" />
          <circle cx="158" cy="90" r="4" fill="#0f172a" />
        </Frame>
      );
    case "門":
      return (
        <Frame bg="#fef3c7">
          <rect x="28" y="28" width="144" height="148" rx="8" fill="#b45309" />
          <rect x="40" y="40" width="54" height="124" fill="#fdba74" />
          <rect x="106" y="40" width="54" height="124" fill="#f59e0b" />
          <circle cx="86" cy="108" r="6" fill="#78350f" />
          <circle cx="114" cy="108" r="6" fill="#78350f" />
        </Frame>
      );
    case "舟":
      return (
        <Frame bg="#e0f2fe">
          <path d="M30 120 Q100 170 170 120 L150 108 Q100 140 50 108 Z" fill="#b45309" />
          <rect x="94" y="48" width="8" height="70" fill="#78350f" />
          <path d="M102 50 L150 88 L102 88 Z" fill="#fb7185" />
          <path className="animate-flow" d="M20 150 Q70 138 100 150 Q130 162 180 148" stroke="#38bdf8" fill="none" strokeWidth="8" />
        </Frame>
      );
    case "車":
      return (
        <Frame bg="#f1f5f9">
          <rect x="40" y="70" width="120" height="50" rx="12" fill="#0f766e" />
          <rect x="70" y="48" width="60" height="28" rx="8" fill="#5eead4" />
          <circle className="animate-spin origin-center" cx="64" cy="132" r="18" fill="#1e293b" />
          <circle cx="64" cy="132" r="8" fill="#94a3b8" />
          <circle className="animate-spin origin-center" cx="136" cy="132" r="18" fill="#1e293b" />
          <circle cx="136" cy="132" r="8" fill="#94a3b8" />
        </Frame>
      );
    case "刀":
      return (
        <Frame bg="#f8fafc">
          <path d="M60 40 L150 100 L60 160 Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="4" />
          <rect x="36" y="86" width="40" height="28" rx="8" fill="#b45309" />
        </Frame>
      );
    case "弓":
      return (
        <Frame bg="#fff7ed">
          <path d="M70 30 Q160 100 70 170" stroke="#c2410c" strokeWidth="12" fill="none" />
          <path d="M74 36 L74 164" stroke="#fde68a" strokeWidth="4" />
          <path d="M74 100 H150" stroke="#78716c" strokeWidth="4" />
          <path d="M150 100 L138 90 L138 110 Z" fill="#57534e" />
        </Frame>
      );
    case "井":
      return (
        <Frame bg="#ecfeff">
          <rect x="40" y="48" width="120" height="120" rx="8" fill="#78716c" />
          <rect x="58" y="66" width="84" height="84" fill="#0369a1" />
          <path d="M40 88 H160 M40 128 H160 M80 48 V168 M120 48 V168" stroke="#d6d3d1" strokeWidth="8" />
          <ellipse cx="100" cy="108" rx="18" ry="10" fill="#7dd3fc" opacity="0.7" />
        </Frame>
      );
    case "禾":
      return (
        <Frame bg="#fef9c3">
          <g className="animate-wave origin-[100px_170px]">
            <path d="M100 40 L100 170" stroke="#a16207" strokeWidth="8" />
            <path d="M100 60 Q60 40 48 70" stroke="#ca8a04" strokeWidth="8" fill="none" />
            <path d="M100 80 Q150 50 160 86" stroke="#ca8a04" strokeWidth="8" fill="none" />
            <ellipse cx="100" cy="42" rx="16" ry="22" fill="#eab308" />
          </g>
        </Frame>
      );
    case "貝":
      return (
        <Frame bg="#e0f2fe">
          <path d="M100 36 Q160 80 140 160 Q100 184 60 160 Q40 80 100 36 Z" fill="#f9a8d4" />
          <path d="M100 48 Q132 86 122 150" stroke="#db2777" fill="none" strokeWidth="4" />
          <path d="M100 52 Q68 90 78 150" stroke="#db2777" fill="none" strokeWidth="4" />
          <path d="M70 110 Q100 96 130 110" stroke="#9d174d" fill="none" strokeWidth="4" />
        </Frame>
      );
    case "衣":
      return (
        <Frame bg="#fae8ff">
          <path d="M100 36 L160 70 L148 84 L128 72 L128 170 L72 170 L72 72 L52 84 L40 70 Z" fill="#7c3aed" />
          <path d="M100 36 L100 170" stroke="#c4b5fd" strokeWidth="6" />
          <circle cx="100" cy="90" r="6" fill="#fde68a" />
          <circle cx="100" cy="118" r="6" fill="#fde68a" />
        </Frame>
      );
    case "竹":
      return (
        <Frame bg="#ecfccb">
          <g className="animate-wave origin-[70px_180px]">
            <rect x="58" y="30" width="18" height="140" rx="6" fill="#16a34a" />
            <path d="M54 70 H80 M54 110 H80" stroke="#14532d" strokeWidth="6" />
            <path d="M76 40 Q110 20 96 54" fill="#86efac" />
          </g>
          <g className="animate-wave origin-[130px_180px]" style={{ animationDelay: "0.25s" }}>
            <rect x="120" y="44" width="18" height="126" rx="6" fill="#22c55e" />
            <path d="M116 84 H144 M116 124 H144" stroke="#14532d" strokeWidth="6" />
            <path d="M138 54 Q168 30 156 66" fill="#86efac" />
          </g>
        </Frame>
      );
    default:
      return (
        <Frame bg="#f1f5f9">
          <text x="100" y="120" textAnchor="middle" fontSize="72" fill="#0f766e">
            {char}
          </text>
        </Frame>
      );
  }
}

export function BronzeGlyph({ char, className }: { char: string; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img">
      <rect width="200" height="200" rx="28" fill="#451a03" />
      <text
        x="100"
        y="132"
        textAnchor="middle"
        fontSize="108"
        fill="#fbbf24"
        fontFamily="serif"
        style={{ paintOrder: "stroke", stroke: "#78350f", strokeWidth: 4 }}
      >
        {char}
      </text>
    </svg>
  );
}

export { Child, Frame };
