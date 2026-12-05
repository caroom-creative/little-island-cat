import type { CharacterLesson, LifeBeat } from "@/data/types";
import { IslandCat } from "@/components/mascot";
import { Pictograph } from "./glyphs";

const BACKDROPS: Record<LifeBeat["kind"], string> = {
  peek: "from-orange-100 to-yellow-50",
  hold: "from-pink-100 to-amber-50",
  outdoor: "from-sky-200 to-lime-100",
  home: "from-yellow-100 to-orange-50",
  play: "from-fuchsia-100 to-pink-50",
  nature: "from-lime-100 to-cyan-100",
};

function House() {
  return (
    <svg viewBox="0 0 120 80" className="absolute bottom-8 left-4 w-28" aria-hidden>
      <path d="M10 40 L60 8 L110 40 V74 H10 Z" fill="#FF8A3D" stroke="#2A1F14" strokeWidth="4" strokeLinejoin="round" />
      <rect x="48" y="46" width="24" height="28" rx="4" fill="#FFE566" stroke="#2A1F14" strokeWidth="3" />
      <rect x="20" y="46" width="18" height="16" rx="3" fill="#90E0EF" stroke="#2A1F14" strokeWidth="3" />
    </svg>
  );
}

function Grass() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-12 rounded-b-3xl border-t-4 border-[#2A1F14] bg-linear-to-t from-green-500 to-lime-300" />
  );
}

export function LifeScene({ lesson, beat }: { lesson: CharacterLesson; beat: LifeBeat }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border-4 border-[#2A1F14] bg-linear-to-b ${BACKDROPS[beat.kind]} min-h-56 md:min-h-72`}
    >
      {beat.kind === "home" || beat.kind === "peek" ? <House /> : null}
      {beat.kind !== "home" && beat.kind !== "peek" ? <Grass /> : null}
      <div className="absolute right-3 top-3 w-24 md:w-32">
        <Pictograph char={lesson.char} />
      </div>
      <div className="absolute bottom-4 left-1/2 w-28 -translate-x-1/2 md:w-32">
        <IslandCat waving={beat.kind === "play"} />
      </div>
      {beat.kind === "peek" ? (
        <div className="absolute inset-y-8 left-0 w-1/3 rounded-r-3xl border-4 border-[#2A1F14] bg-[#C07A3A]" />
      ) : null}
    </div>
  );
}
