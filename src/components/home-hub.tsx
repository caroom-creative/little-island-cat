"use client";

import Link from "next/link";
import { ISLANDS } from "@/data/islands";
import { CHARACTERS } from "@/data/characters";
import { useProgress } from "@/lib/use-progress";
import { Fox } from "./fox";
import { islandStars, nextLessonId, totalStars } from "@/lib/progress";
import { StarsRow } from "./stars-row";
import { Pictograph } from "./pictograph/glyphs";

export function HomeHub() {
  const { state } = useProgress();
  const nextId = state ? nextLessonId(state) : CHARACTERS[0].id;
  const next = CHARACTERS.find((c) => c.id === nextId) ?? CHARACTERS[0];
  const stars = state ? totalStars(state) : 0;

  return (
    <div className="flex flex-col gap-6">
      <section className="grid items-center gap-4 rounded-[2rem] bg-teal-900 p-6 text-amber-50 md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <p className="text-sm tracking-wide text-amber-200">海外小孩的繁體識字島</p>
          <h1 className="mt-1 text-4xl font-black md:text-5xl">跟小島狐學四十個象形字</h1>
          <p className="mt-2 max-w-xl text-teal-100">
            書面語、英文、粵拼。聽粵語讀書面語。沒有普通話，沒有簡體。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href={`/learn/${next.id}`}
              className="inline-flex h-12 items-center rounded-full bg-amber-300 px-5 text-lg font-bold text-teal-950"
            >
              繼續學「{next.char}」
            </Link>
            <p className="text-sm text-teal-100">
              星星 {stars}／120 · 連續 {state?.streak ?? 0} 天
            </p>
          </div>
        </div>
        <Fox className="mx-auto h-28 w-28 md:h-36 md:w-36" waving />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {ISLANDS.map((island) => {
          const stats = state ? islandStars(state, island.id) : { earned: 0, total: 30 };
          const chars = CHARACTERS.filter((c) => c.island === island.id);
          return (
            <Link
              key={island.id}
              href={`/island/${island.id}`}
              className={`rounded-[2rem] bg-linear-to-br ${island.color} p-5 shadow-sm ring-1 ring-teal-900/5`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-3xl">{island.emoji}</p>
                  <h2 className="text-2xl font-black text-teal-950">{island.title}</h2>
                  <p className="text-sm text-teal-800">{island.titleEn}</p>
                </div>
                <StarsRow n={Math.min(3, Math.round((stats.earned / stats.total) * 3))} />
              </div>
              <p className="mt-3 font-serif text-2xl tracking-widest text-teal-950/80">
                {chars.map((c) => c.char).join(" ")}
              </p>
              <p className="mt-2 text-sm font-medium text-teal-900">
                {stats.earned}／{stats.total} 星
              </p>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <Link href="/play/daily" className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-lg font-bold text-teal-950">每日三字加一詞</p>
          <p className="text-sm text-teal-700">Three characters + one word</p>
        </Link>
        <Link href="/play/match" className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-lg font-bold text-teal-950">看圖識字</p>
          <p className="text-sm text-teal-700">Match pictograph to character</p>
        </Link>
        <Link href="/play/bingo" className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-lg font-bold text-teal-950">字字雙連</p>
          <p className="text-sm text-teal-700">Connect two characters</p>
        </Link>
      </section>

      <section className="overflow-x-auto rounded-[2rem] bg-white p-4">
        <p className="mb-3 text-sm font-semibold text-teal-800">四十個字都能看卡通</p>
        <div className="flex gap-3">
          {CHARACTERS.map((c) => (
            <Link key={c.id} href={`/learn/${c.id}`} className="w-20 shrink-0 text-center">
              <Pictograph char={c.char} />
              <p className="mt-1 font-serif text-xl">{c.char}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
