import type { CSSProperties, ReactNode } from "react";

const LINE = "#1F6B5E";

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
    <svg viewBox="0 0 200 200" className={className} role="presentation" aria-hidden>
      <rect x="8" y="12" width="184" height="180" rx="52" fill="#073D36" opacity="0.07" />
      <rect x="4" y="4" width="192" height="192" rx="50" fill={bg} />
      <rect x="4" y="4" width="192" height="192" rx="50" fill="none" stroke="#fff" strokeWidth="5" opacity="0.55" />
      <ellipse cx="78" cy="36" rx="54" ry="22" fill="#fff" opacity="0.28" />
      {children}
    </svg>
  );
}

function Shine({ cx, cy, rx = 18, ry = 10 }: { cx: number; cy: number; rx?: number; ry?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" opacity="0.45" />;
}

function Eyes({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-14" cy="0" r="11" fill="#fff" />
      <circle cx="14" cy="0" r="11" fill="#fff" />
      <circle cx="-13" cy="2" r="6" fill="#073D36" />
      <circle cx="15" cy="2" r="6" fill="#073D36" />
      <circle cx="-10" cy="-1" r="2.2" fill="#fff" />
      <circle cx="18" cy="-1" r="2.2" fill="#fff" />
      <ellipse cx="-22" cy="10" rx="6" ry="3.2" fill="#F8C6AE" opacity="0.9" />
      <ellipse cx="22" cy="10" rx="6" ry="3.2" fill="#F8C6AE" opacity="0.9" />
    </g>
  );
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
  return (
    <div className={className} style={style} role="img" aria-label={`象形圖「${char}」`}>
      {glyph(char)}
    </div>
  );
}

function glyph(char: string) {
  switch (char) {
    case "日":
      return (
        <Frame bg="#FFF3A3">
          <circle className="animate-rise origin-center" cx="100" cy="96" r="52" fill="#FFB703" stroke={LINE} strokeWidth="7" />
          <circle cx="100" cy="96" r="28" fill="#FFE566" />
          <Shine cx={82} cy={80} />
          <rect x="28" y="154" width="144" height="22" rx="11" fill="#FF8A3D" stroke={LINE} strokeWidth="5" />
        </Frame>
      );
    case "月":
      return (
        <Frame bg="#3D2C8D">
          <circle cx="58" cy="48" r="5" fill="#FFE566" />
          <circle cx="150" cy="40" r="4" fill="#FFE566" />
          <circle cx="40" cy="130" r="3.5" fill="#FFD6E8" />
          <path
            className="animate-glow"
            d="M124 42 A54 54 0 1 0 124 158 A40 40 0 1 1 124 42 Z"
            fill="#FFE566"
            stroke={LINE}
            strokeWidth="7"
          />
          <Shine cx={108} cy={78} rx={12} ry={8} />
        </Frame>
      );
    case "山":
      return (
        <Frame bg="#C8F4FF">
          <path d="M18 158 L70 68 L100 118 L132 48 L184 158 Z" fill="#2EC4B6" stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
          <path d="M70 68 L86 94 L58 94 Z" fill="#fff" />
          <path d="M132 48 L146 72 L118 72 Z" fill="#fff" />
          <rect x="10" y="154" width="180" height="32" rx="10" fill="#7CDB6A" stroke={LINE} strokeWidth="6" />
        </Frame>
      );
    case "水":
      return (
        <Frame bg="#D6F4FF">
          <path d="M22 78 Q70 42 100 86 Q132 128 178 92 L178 170 L22 170 Z" fill="#4CC9F0" stroke={LINE} strokeWidth="7" strokeLinejoin="round" />
          <ellipse className="animate-drip" cx="72" cy="52" rx="14" ry="20" fill="#90E0EF" stroke={LINE} strokeWidth="4" />
          <ellipse className="animate-drip" cx="122" cy="40" rx="11" ry="16" fill="#CAF0F8" stroke={LINE} strokeWidth="4" style={{ animationDelay: "0.4s" }} />
          <path d="M44 118 Q78 136 112 118 Q140 104 166 124" fill="none" stroke="#0077B6" strokeWidth="8" strokeLinecap="round" />
        </Frame>
      );
    case "火":
      return (
        <Frame bg="#3D1A08">
          <path
            className="animate-flicker origin-[100px_150px]"
            d="M100 36 Q68 90 78 128 Q48 110 58 152 Q90 184 100 172 Q110 184 142 152 Q152 110 122 128 Q132 90 100 36 Z"
            fill="#FF6B35"
            stroke={LINE}
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            className="animate-flicker origin-[100px_150px]"
            d="M100 78 Q86 112 92 142 Q100 158 108 142 Q114 112 100 78 Z"
            fill="#FFE566"
            style={{ animationDelay: "0.2s" }}
          />
        </Frame>
      );
    case "木":
      return (
        <Frame bg="#E4FDC7">
          <rect x="88" y="96" width="24" height="64" rx="8" fill="#C07A3A" stroke={LINE} strokeWidth="5" />
          <ellipse cx="100" cy="78" rx="58" ry="42" fill="#3DDC97" stroke={LINE} strokeWidth="7" />
          <ellipse cx="100" cy="62" rx="34" ry="22" fill="#7CDB6A" />
          <Shine cx={82} cy={58} />
        </Frame>
      );
    case "田":
      return (
        <Frame bg="#FFF3A3">
          <rect x="28" y="38" width="144" height="124" rx="18" fill="#7CDB6A" stroke={LINE} strokeWidth="8" />
          <path d="M100 38 V162 M28 100 H172" stroke={LINE} strokeWidth="8" />
          <path d="M44 70 Q62 58 80 72" fill="none" stroke="#E4FDC7" strokeWidth="6" strokeLinecap="round" />
          <path d="M122 122 Q142 110 160 126" fill="none" stroke="#E4FDC7" strokeWidth="6" strokeLinecap="round" />
        </Frame>
      );
    case "雨":
      return (
        <Frame bg="#B8D4F0">
          <ellipse cx="100" cy="56" rx="64" ry="30" fill="#F8FBFF" stroke={LINE} strokeWidth="6" />
          <ellipse cx="72" cy="50" rx="26" ry="16" fill="#fff" />
          <g className="animate-rain" stroke="#3A86FF" strokeWidth="10" strokeLinecap="round">
            <path d="M52 96 l-6 28" />
            <path d="M82 102 l-6 32" />
            <path d="M112 96 l-6 30" />
            <path d="M142 104 l-6 28" />
          </g>
        </Frame>
      );
    case "石":
      return (
        <Frame bg="#E8EEF5">
          <path
            d="M40 132 L72 68 L132 58 L168 122 L140 162 L48 160 Z"
            fill="#C5CBD3"
            stroke={LINE}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <Shine cx={90} cy={90} rx={16} ry={10} />
        </Frame>
      );
    case "川":
      return (
        <Frame bg="#D6F4FF">
          <path className="animate-flow" d="M44 24 Q62 80 44 128 Q28 172 50 186" stroke="#0077B6" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path className="animate-flow" d="M100 20 Q118 86 96 132 Q80 178 106 188" stroke="#4CC9F0" strokeWidth="16" fill="none" strokeLinecap="round" style={{ animationDelay: "0.3s" }} />
          <path className="animate-flow" d="M156 24 Q138 86 160 132 Q176 174 148 188" stroke="#90E0EF" strokeWidth="16" fill="none" strokeLinecap="round" style={{ animationDelay: "0.6s" }} />
        </Frame>
      );
    case "人":
      return (
        <Frame bg="#FFD6E8">
          <circle cx="100" cy="52" r="28" fill="#FFD34E" stroke={LINE} strokeWidth="6" />
          <Eyes x={100} y={52} s={0.85} />
          <path d="M88 78 Q100 86 112 78" fill="none" stroke={LINE} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M100 80 L100 118" stroke="#FF5D8F" strokeWidth="14" strokeLinecap="round" />
          <path d="M100 96 L58 128" stroke="#FF5D8F" strokeWidth="12" strokeLinecap="round" />
          <path d="M100 96 L142 128" stroke="#FF5D8F" strokeWidth="12" strokeLinecap="round" />
          <path d="M100 118 L74 168" stroke="#E11D74" strokeWidth="12" strokeLinecap="round" />
          <path d="M100 118 L126 168" stroke="#E11D74" strokeWidth="12" strokeLinecap="round" />
        </Frame>
      );
    case "口":
      return (
        <Frame bg="#FFD6E8">
          <ellipse cx="100" cy="108" rx="58" ry="50" fill="#FF8FAB" stroke={LINE} strokeWidth="7" />
          <Eyes x={100} y={86} s={0.9} />
          <ellipse className="animate-mouth" cx="100" cy="124" rx="30" ry="16" fill="#6B1E3A" stroke={LINE} strokeWidth="4" />
          <ellipse cx="100" cy="128" rx="16" ry="7" fill="#FF5D8F" />
        </Frame>
      );
    case "目":
      return (
        <Frame bg="#E4E9FF">
          <ellipse cx="100" cy="100" rx="72" ry="46" fill="#fff" stroke={LINE} strokeWidth="8" />
          <circle className="animate-blink" cx="100" cy="100" r="26" fill="#2EC4B6" stroke={LINE} strokeWidth="4" />
          <circle cx="110" cy="90" r="10" fill="#E8FFFE" />
          <circle cx="100" cy="102" r="10" fill={LINE} />
        </Frame>
      );
    case "手":
      return (
        <Frame bg="#FFE0C2">
          <g className="animate-wave origin-[100px_140px]">
            <rect x="86" y="112" width="28" height="52" rx="14" fill="#FFD34E" stroke={LINE} strokeWidth="5" />
            <rect x="46" y="50" width="22" height="66" rx="11" fill="#FFC107" stroke={LINE} strokeWidth="5" transform="rotate(-16 57 83)" />
            <rect x="70" y="34" width="22" height="72" rx="11" fill="#FFC107" stroke={LINE} strokeWidth="5" />
            <rect x="94" y="26" width="22" height="76" rx="11" fill="#FFB703" stroke={LINE} strokeWidth="5" />
            <rect x="118" y="38" width="22" height="68" rx="11" fill="#FFC107" stroke={LINE} strokeWidth="5" />
            <rect x="140" y="60" width="22" height="52" rx="11" fill="#FFC107" stroke={LINE} strokeWidth="5" transform="rotate(18 151 86)" />
          </g>
        </Frame>
      );
    case "耳":
      return (
        <Frame bg="#F3D7FF">
          <path
            d="M72 38 Q38 100 74 168 Q94 148 90 100 Q94 58 118 46 Q92 26 72 38 Z"
            fill="#FF8FAB"
            stroke={LINE}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path d="M86 72 Q70 102 90 140" fill="none" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
          <circle cx="78" cy="102" r="10" fill="#FF5D8F" />
        </Frame>
      );
    case "心":
      return (
        <Frame bg="#FFD6E8">
          <path
            className="animate-glow"
            d="M100 166 C22 102 38 40 100 78 C162 40 178 102 100 166 Z"
            fill="#FF5D8F"
            stroke={LINE}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <Shine cx={76} cy={86} />
        </Frame>
      );
    case "足":
      return (
        <Frame bg="#C8F8EC">
          <ellipse cx="118" cy="142" rx="52" ry="30" fill="#FFD34E" stroke={LINE} strokeWidth="6" />
          <rect x="76" y="46" width="32" height="92" rx="16" fill="#FFE566" stroke={LINE} strokeWidth="6" />
          <circle cx="78" cy="138" r="11" fill="#FFF4C2" stroke={LINE} strokeWidth="4" />
          <circle cx="102" cy="150" r="10" fill="#FFF4C2" stroke={LINE} strokeWidth="4" />
          <circle cx="126" cy="154" r="10" fill="#FFF4C2" stroke={LINE} strokeWidth="4" />
          <circle cx="150" cy="146" r="9" fill="#FFF4C2" stroke={LINE} strokeWidth="4" />
        </Frame>
      );
    case "牙":
      return (
        <Frame bg="#FFF8F0">
          <path d="M30 70 Q100 22 170 70 L170 92 Q100 52 30 92 Z" fill="#FF8FAB" stroke={LINE} strokeWidth="6" />
          <path d="M30 132 Q100 180 170 132 L170 110 Q100 150 30 110 Z" fill="#FF8FAB" stroke={LINE} strokeWidth="6" />
          <g fill="#fff" stroke={LINE} strokeWidth="4">
            <rect x="54" y="74" width="24" height="38" rx="8" />
            <rect x="88" y="66" width="24" height="42" rx="8" />
            <rect x="122" y="74" width="24" height="38" rx="8" />
          </g>
        </Frame>
      );
    case "毛":
      return (
        <Frame bg="#FFF3A3">
          <path
            d="M100 168 C42 138 50 42 100 32 C150 42 158 138 100 168 Z"
            fill="#FFC07A"
            stroke={LINE}
            strokeWidth="7"
          />
          <g stroke={LINE} strokeWidth="7" fill="none" strokeLinecap="round">
            <path className="animate-wave origin-[100px_40px]" d="M70 52 Q58 20 82 18" />
            <path className="animate-wave origin-[100px_30px]" d="M100 34 Q100 8 120 16" />
            <path className="animate-wave origin-[120px_40px]" d="M128 50 Q152 18 140 14" />
          </g>
        </Frame>
      );
    case "首":
      return (
        <Frame bg="#FFE566">
          <path d="M52 70 Q70 24 100 22 Q130 24 148 70" fill="#6B3F1D" stroke={LINE} strokeWidth="6" />
          <circle cx="100" cy="108" r="48" fill="#FFD34E" stroke={LINE} strokeWidth="6" />
          <Eyes x={100} y={102} />
          <ellipse cx="78" cy="118" rx="8" ry="4" fill="#FF8FAB" />
          <ellipse cx="122" cy="118" rx="8" ry="4" fill="#FF8FAB" />
          <path d="M88 128 Q100 138 112 128" fill="none" stroke={LINE} strokeWidth="4" strokeLinecap="round" />
        </Frame>
      );
    case "魚":
      return (
        <Frame bg="#D6F4FF">
          <g className="animate-swim">
            <ellipse cx="110" cy="100" rx="52" ry="32" fill="#4CC9F0" stroke={LINE} strokeWidth="6" />
            <path d="M58 100 L24 74 L32 100 L24 126 Z" fill="#0077B6" stroke={LINE} strokeWidth="5" strokeLinejoin="round" />
            <Eyes x={138} y={94} s={0.55} />
            <path d="M100 78 Q110 62 126 78" fill="#90E0EF" stroke={LINE} strokeWidth="3" />
          </g>
        </Frame>
      );
    case "鳥":
      return (
        <Frame bg="#D6F4FF">
          <g className="animate-flap origin-[100px_110px]">
            <ellipse cx="108" cy="120" rx="38" ry="24" fill="#FF8A3D" stroke={LINE} strokeWidth="6" />
            <circle cx="144" cy="98" r="22" fill="#FFB703" stroke={LINE} strokeWidth="6" />
            <path d="M162 100 L186 94 L162 112 Z" fill="#FFE566" stroke={LINE} strokeWidth="4" strokeLinejoin="round" />
            <circle cx="150" cy="94" r="5" fill={LINE} />
            <circle cx="152" cy="92" r="1.6" fill="#fff" />
            <path d="M70 112 Q26 68 88 96" fill="#FFC07A" stroke={LINE} strokeWidth="5" />
            <path d="M70 126 Q26 154 90 132" fill="#FFC07A" stroke={LINE} strokeWidth="5" />
            <path d="M118 142 L110 166 M130 144 L136 166" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
          </g>
        </Frame>
      );
    case "馬":
      return (
        <Frame bg="#D9F8C8">
          <ellipse cx="112" cy="120" rx="50" ry="28" fill="#C07A3A" stroke={LINE} strokeWidth="6" />
          <path d="M70 112 L46 68 L64 68 L88 106" fill="#8B5A2B" stroke={LINE} strokeWidth="5" strokeLinejoin="round" />
          <circle cx="54" cy="64" r="10" fill="#8B5A2B" stroke={LINE} strokeWidth="4" />
          <circle cx="56" cy="62" r="3" fill={LINE} />
          <path d="M78 142 L74 170 M98 146 L98 172 M126 146 L128 172 M144 142 L152 168" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
          <path className="animate-wave origin-[60px_80px]" d="M58 78 Q38 56 72 48" fill="none" stroke="#FFD34E" strokeWidth="8" strokeLinecap="round" />
        </Frame>
      );
    case "羊":
      return (
        <Frame bg="#E8FFE8">
          <ellipse cx="100" cy="132" rx="54" ry="34" fill="#fff" stroke={LINE} strokeWidth="6" />
          <circle cx="100" cy="78" r="32" fill="#fff" stroke={LINE} strokeWidth="6" />
          <path d="M78 56 Q64 24 94 46" fill="none" stroke="#C5CBD3" strokeWidth="10" strokeLinecap="round" />
          <path d="M122 56 Q136 24 106 46" fill="none" stroke="#C5CBD3" strokeWidth="10" strokeLinecap="round" />
          <Eyes x={100} y={78} s={0.8} />
          <ellipse cx="100" cy="92" rx="6" ry="4" fill="#FF8FAB" />
        </Frame>
      );
    case "牛":
      return (
        <Frame bg="#FFF3A3">
          <ellipse cx="108" cy="126" rx="54" ry="32" fill="#A98467" stroke={LINE} strokeWidth="6" />
          <circle cx="156" cy="98" r="24" fill="#8B5A2B" stroke={LINE} strokeWidth="6" />
          <path d="M140 82 Q126 42 160 54" fill="none" stroke={LINE} strokeWidth="10" strokeLinecap="round" />
          <path d="M168 82 Q190 42 180 76" fill="none" stroke={LINE} strokeWidth="10" strokeLinecap="round" />
          <circle cx="162" cy="94" r="4.5" fill={LINE} />
          <circle cx="164" cy="92" r="1.5" fill="#fff" />
          <path d="M70 150 L64 176 M92 154 L88 178 M126 154 L130 178 M148 148 L158 174" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
        </Frame>
      );
    case "蟲":
      return (
        <Frame bg="#E4FDC7">
          <ellipse cx="70" cy="112" rx="20" ry="18" fill="#7CDB6A" stroke={LINE} strokeWidth="5" />
          <ellipse cx="106" cy="112" rx="20" ry="18" fill="#3DDC97" stroke={LINE} strokeWidth="5" />
          <ellipse cx="142" cy="112" rx="20" ry="18" fill="#7CDB6A" stroke={LINE} strokeWidth="5" />
          <path d="M54 100 L40 78 M54 124 L38 142" stroke={LINE} strokeWidth="5" strokeLinecap="round" />
          <Eyes x={70} y={108} s={0.42} />
        </Frame>
      );
    case "龜":
      return (
        <Frame bg="#C8F8EC">
          <ellipse cx="110" cy="110" rx="54" ry="42" fill="#2EC4B6" stroke={LINE} strokeWidth="7" />
          <path d="M80 88 L110 68 L140 88 L140 132 L110 152 L80 132 Z" fill="#7CDB6A" stroke={LINE} strokeWidth="5" />
          <path d="M110 68 V152 M80 110 H140" stroke={LINE} strokeWidth="4" />
          <ellipse cx="48" cy="110" rx="18" ry="14" fill="#2EC4B6" stroke={LINE} strokeWidth="5" />
          <circle cx="42" cy="106" r="4" fill={LINE} />
          <circle cx="43.5" cy="104.5" r="1.4" fill="#fff" />
        </Frame>
      );
    case "鹿":
      return (
        <Frame bg="#E4FDC7">
          <ellipse cx="110" cy="130" rx="46" ry="26" fill="#C07A3A" stroke={LINE} strokeWidth="6" />
          <circle cx="152" cy="100" r="20" fill="#E07A3D" stroke={LINE} strokeWidth="6" />
          <path d="M144 86 L128 44 L150 62 L162 36 L170 86" fill="none" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
          <circle cx="158" cy="96" r="4" fill={LINE} />
          <circle cx="159.5" cy="94" r="1.4" fill="#fff" />
          <path d="M80 150 L74 176 M100 154 L98 178 M124 154 L128 178 M142 148 L154 174" stroke={LINE} strokeWidth="7" strokeLinecap="round" />
        </Frame>
      );
    case "犬":
      return (
        <Frame bg="#FFE0C2">
          <ellipse cx="108" cy="126" rx="48" ry="28" fill="#C07A3A" stroke={LINE} strokeWidth="6" />
          <circle cx="150" cy="102" r="22" fill="#8B5A2B" stroke={LINE} strokeWidth="6" />
          <path d="M138 86 L126 58 L150 80" fill="#6B3F1D" stroke={LINE} strokeWidth="4" />
          <path className="animate-wave origin-[70px_120px]" d="M62 122 Q38 100 56 152" fill="#E07A3D" stroke={LINE} strokeWidth="5" />
          <circle cx="156" cy="98" r="4.5" fill={LINE} />
          <circle cx="157.5" cy="96" r="1.5" fill="#fff" />
          <path d="M78 150 L70 176 M98 154 L96 178 M122 154 L126 178 M142 148 L152 174" stroke={LINE} strokeWidth="7" strokeLinecap="round" />
        </Frame>
      );
    case "象":
      return (
        <Frame bg="#E8EEF5">
          <ellipse cx="108" cy="120" rx="52" ry="34" fill="#C5CBD3" stroke={LINE} strokeWidth="6" />
          <circle cx="152" cy="96" r="26" fill="#9AA3B2" stroke={LINE} strokeWidth="6" />
          <path
            className="animate-drip origin-[168px_110px]"
            d="M170 110 Q200 152 148 170 Q178 140 166 118"
            fill="#7D8796"
            stroke={LINE}
            strokeWidth="5"
          />
          <circle cx="160" cy="90" r="5" fill={LINE} />
          <circle cx="161.5" cy="88" r="1.6" fill="#fff" />
          <path d="M70 150 L62 176 M92 156 L88 178 M124 156 L128 178 M148 150 L158 176" stroke={LINE} strokeWidth="8" strokeLinecap="round" />
        </Frame>
      );
    case "門":
      return (
        <Frame bg="#FFF3A3">
          <rect x="30" y="28" width="140" height="144" rx="16" fill="#C07A3A" stroke={LINE} strokeWidth="7" />
          <rect x="42" y="42" width="52" height="118" rx="10" fill="#FFC07A" stroke={LINE} strokeWidth="5" />
          <rect x="106" y="42" width="52" height="118" rx="10" fill="#FFB703" stroke={LINE} strokeWidth="5" />
          <circle cx="86" cy="108" r="8" fill="#FFE566" stroke={LINE} strokeWidth="4" />
          <circle cx="114" cy="108" r="8" fill="#FFE566" stroke={LINE} strokeWidth="4" />
        </Frame>
      );
    case "舟":
      return (
        <Frame bg="#D6F4FF">
          <path d="M28 122 Q100 174 172 122 L152 108 Q100 140 48 108 Z" fill="#C07A3A" stroke={LINE} strokeWidth="6" strokeLinejoin="round" />
          <rect x="92" y="48" width="12" height="70" rx="4" fill="#8B5A2B" stroke={LINE} strokeWidth="4" />
          <path d="M104 50 L154 90 L104 90 Z" fill="#FF8FAB" stroke={LINE} strokeWidth="5" strokeLinejoin="round" />
          <path className="animate-flow" d="M18 156 Q70 140 100 156 Q130 172 184 150" fill="none" stroke="#4CC9F0" strokeWidth="10" strokeLinecap="round" />
        </Frame>
      );
    case "車":
      return (
        <Frame bg="#EEF2FF">
          <rect x="38" y="70" width="124" height="52" rx="18" fill="#2EC4B6" stroke={LINE} strokeWidth="6" />
          <rect x="70" y="46" width="60" height="30" rx="12" fill="#90E0EF" stroke={LINE} strokeWidth="5" />
          <circle className="animate-spin origin-center" cx="64" cy="134" r="20" fill={LINE} />
          <circle cx="64" cy="134" r="8" fill="#C5CBD3" />
          <circle className="animate-spin origin-center" cx="136" cy="134" r="20" fill={LINE} />
          <circle cx="136" cy="134" r="8" fill="#C5CBD3" />
        </Frame>
      );
    case "刀":
      return (
        <Frame bg="#FFF8F0">
          <path d="M58 38 L154 100 L58 162 Z" fill="#E8EEF5" stroke={LINE} strokeWidth="6" strokeLinejoin="round" />
          <rect x="32" y="86" width="44" height="30" rx="12" fill="#C07A3A" stroke={LINE} strokeWidth="5" />
        </Frame>
      );
    case "弓":
      return (
        <Frame bg="#FFE0C2">
          <path d="M70 28 Q164 100 70 172" fill="none" stroke="#E07A3D" strokeWidth="14" strokeLinecap="round" />
          <path d="M74 36 L74 164" stroke="#FFE566" strokeWidth="5" />
          <path d="M74 100 H152" stroke={LINE} strokeWidth="5" />
          <path d="M152 100 L138 88 L138 112 Z" fill={LINE} />
        </Frame>
      );
    case "井":
      return (
        <Frame bg="#D6F4FF">
          <rect x="38" y="46" width="124" height="120" rx="16" fill="#C5CBD3" stroke={LINE} strokeWidth="7" />
          <rect x="56" y="64" width="88" height="84" rx="10" fill="#0077B6" stroke={LINE} strokeWidth="5" />
          <path d="M38 86 H162 M38 126 H162 M80 46 V166 M120 46 V166" stroke="#F8FBFF" strokeWidth="8" />
          <ellipse cx="100" cy="108" rx="18" ry="10" fill="#90E0EF" />
        </Frame>
      );
    case "禾":
      return (
        <Frame bg="#FFF3A3">
          <g className="animate-wave origin-[100px_170px]">
            <path d="M100 40 L100 168" stroke="#C07A3A" strokeWidth="10" strokeLinecap="round" />
            <path d="M100 60 Q58 38 46 70" fill="none" stroke="#FFB703" strokeWidth="10" strokeLinecap="round" />
            <path d="M100 80 Q150 48 162 86" fill="none" stroke="#FFB703" strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="100" cy="42" rx="18" ry="24" fill="#FFE566" stroke={LINE} strokeWidth="5" />
          </g>
        </Frame>
      );
    case "貝":
      return (
        <Frame bg="#D6F4FF">
          <path
            d="M100 34 Q162 80 142 160 Q100 184 58 160 Q38 80 100 34 Z"
            fill="#FF8FAB"
            stroke={LINE}
            strokeWidth="7"
          />
          <path d="M100 50 Q134 88 124 150" fill="none" stroke="#E11D74" strokeWidth="5" />
          <path d="M100 54 Q66 92 76 150" fill="none" stroke="#E11D74" strokeWidth="5" />
          <Shine cx={86} cy={80} />
        </Frame>
      );
    case "衣":
      return (
        <Frame bg="#F3D7FF">
          <path
            d="M100 34 L164 70 L150 86 L130 74 L130 168 L70 168 L70 74 L50 86 L36 70 Z"
            fill="#7B4DFF"
            stroke={LINE}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path d="M100 34 L100 168" stroke="#E4D7FF" strokeWidth="7" />
          <circle cx="100" cy="92" r="8" fill="#FFE566" stroke={LINE} strokeWidth="3" />
          <circle cx="100" cy="120" r="8" fill="#FFE566" stroke={LINE} strokeWidth="3" />
        </Frame>
      );
    case "竹":
      return (
        <Frame bg="#E4FDC7">
          <g className="animate-wave origin-[70px_180px]">
            <rect x="54" y="28" width="22" height="142" rx="10" fill="#3DDC97" stroke={LINE} strokeWidth="5" />
            <path d="M50 70 H80 M50 112 H80" stroke={LINE} strokeWidth="6" />
            <path d="M76 40 Q112 18 98 56" fill="#7CDB6A" stroke={LINE} strokeWidth="4" />
          </g>
          <g className="animate-wave origin-[130px_180px]" style={{ animationDelay: "0.25s" }}>
            <rect x="118" y="42" width="22" height="128" rx="10" fill="#7CDB6A" stroke={LINE} strokeWidth="5" />
            <path d="M114 84 H144 M114 126 H144" stroke={LINE} strokeWidth="6" />
            <path d="M140 54 Q172 28 158 68" fill="#B6F0A2" stroke={LINE} strokeWidth="4" />
          </g>
        </Frame>
      );
    default:
      return (
        <Frame bg="#EEF2FF">
          <text x="100" y="120" textAnchor="middle" fontSize="72" fill="#2EC4B6" stroke={LINE} strokeWidth="2">
            {char}
          </text>
        </Frame>
      );
  }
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
