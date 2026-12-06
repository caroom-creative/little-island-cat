"use client";

import Link from "next/link";
import { CHARACTERS } from "@/data/characters";
import { ISLANDS } from "@/data/islands";
import type { IslandId } from "@/data/types";
import { useProgress } from "@/lib/use-progress";
import { Pictograph } from "./pictograph/glyphs";
import { StarsRow } from "./stars-row";
import { isLessonComplete } from "@/lib/progress";

export function IslandMap({ islandId }: { islandId: IslandId }) {
  const island = ISLANDS.find((i) => i.id === islandId);
  const { state, hydrated } = useProgress();
  const chars = CHARACTERS.filter((c) => c.island === islandId);
  if (!island) return null;

  return (
    <div className="flex flex-col gap-5">
      <div>
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-teal-800">
          ← 回繁字貓島
        </Link>
        <p className="mt-2 text-sm font-black text-teal-800">你在這座島上 · You are on this island</p>
        <h1 className="mt-1 text-4xl font-black text-teal-950">
          {island.emoji} {island.title}
        </h1>
        <p className="text-teal-700">{island.titleEn}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-5">
        {chars.map((c) => {
          const done = hydrated && state ? isLessonComplete(state, c.id) : false;
          return (
            <Link
              key={c.id}
              href={`/learn/${c.id}`}
              className="rounded-[1.6rem] bg-white p-3 shadow-sm ring-2 ring-teal-100"
            >
              <Pictograph char={c.char} />
              <div className="mt-2 flex items-center justify-between">
                <span className="font-serif text-3xl">{c.char}</span>
                <StarsRow n={hydrated ? (state?.stars[c.id] ?? 0) : 0} />
              </div>
              <p className="font-mono text-sm text-teal-700">{c.jyutping}</p>
              <p className="text-xs text-stone-600">{c.english}</p>
              <p className="mt-1 text-xs font-bold text-teal-800">{done ? "已學會" : "開始"}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
