import type { CharacterLesson, LifeBeat } from "@/data/types";
import { IslandCat } from "@/components/mascot";
import { Pictograph } from "./glyphs";

const BACKDROPS: Record<LifeBeat["kind"], string> = {
  peek: "from-peach to-lemon",
  hold: "from-lilac/70 to-peach/80",
  outdoor: "from-sky to-mint",
  home: "from-lemon to-peach",
  play: "from-lilac/80 to-sky",
  nature: "from-mint to-sky",
};

function House() {
  return (
    <svg viewBox="0 0 120 80" className="absolute bottom-8 left-4 w-28" aria-hidden>
      <path d="M10 40 L60 8 L110 40 V74 H10 Z" fill="#FF7628" strokeLinejoin="round" />
      <rect x="48" y="46" width="24" height="28" rx="8" fill="#FFD43B" />
      <rect x="20" y="46" width="18" height="16" rx="6" fill="#21BCEB" />
    </svg>
  );
}

function Grass() {
  return <div className="absolute inset-x-0 bottom-0 h-12 rounded-b-[1.6rem] bg-linear-to-t from-leaf to-mint" />;
}

export function LifeScene({ lesson, beat }: { lesson: CharacterLesson; beat: LifeBeat }) {
  return (
    <div className={`nature-card relative min-h-56 overflow-hidden bg-linear-to-b md:min-h-72 ${BACKDROPS[beat.kind]}`}>
      {beat.kind === "home" || beat.kind === "peek" ? <House /> : null}
      {beat.kind !== "home" && beat.kind !== "peek" ? <Grass /> : null}
      <div className="absolute right-3 top-3 w-24 md:w-32">
        <Pictograph char={lesson.char} />
      </div>
      <div className="absolute bottom-4 left-1/2 w-28 -translate-x-1/2 md:w-32">
        <IslandCat waving={beat.kind === "play"} />
      </div>
      {beat.kind === "peek" ? <div className="absolute inset-y-8 left-0 w-1/3 rounded-r-[1.75rem] bg-[#C07A3A]/90" /> : null}
    </div>
  );
}
