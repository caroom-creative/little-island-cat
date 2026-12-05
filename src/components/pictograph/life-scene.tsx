import type { CharacterLesson, LifeBeat } from "@/data/types";
import { Fox } from "@/components/fox";
import { Pictograph } from "./glyphs";

const BACKDROPS: Record<LifeBeat["kind"], string> = {
  peek: "from-amber-100 to-orange-50",
  hold: "from-rose-100 to-amber-50",
  outdoor: "from-sky-200 to-emerald-100",
  home: "from-orange-100 to-yellow-50",
  play: "from-violet-100 to-fuchsia-50",
  nature: "from-lime-100 to-teal-100",
};

function House() {
  return (
    <svg viewBox="0 0 120 80" className="absolute bottom-8 left-4 w-28 opacity-80" aria-hidden>
      <path d="M10 40 L60 8 L110 40 V76 H10 Z" fill="#fb923c" />
      <rect x="48" y="46" width="24" height="30" fill="#9a3412" />
      <rect x="20" y="46" width="18" height="16" fill="#7dd3fc" />
    </svg>
  );
}

function Grass() {
  return (
    <div className="absolute inset-x-0 bottom-0 h-10 rounded-b-3xl bg-linear-to-t from-green-600 to-green-400" />
  );
}

export function LifeScene({ lesson, beat }: { lesson: CharacterLesson; beat: LifeBeat }) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl bg-linear-to-b ${BACKDROPS[beat.kind]} min-h-56 md:min-h-72`}
    >
      {beat.kind === "home" || beat.kind === "peek" ? <House /> : null}
      {beat.kind !== "home" && beat.kind !== "peek" ? <Grass /> : null}
      <div className="absolute right-3 top-3 w-24 md:w-32 drop-shadow-md">
        <Pictograph char={lesson.char} />
      </div>
      <div className="absolute bottom-6 left-1/2 w-24 -translate-x-1/2 md:w-28">
        <Fox waving={beat.kind === "play"} />
      </div>
      {beat.kind === "peek" ? (
        <div className="absolute inset-y-8 left-0 w-1/3 rounded-r-3xl bg-amber-800/80" />
      ) : null}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-linear-to-b from-white/40 to-transparent" />
    </div>
  );
}
