"use client";

import { useRef } from "react";
import Link from "next/link";
import { ISLANDS } from "@/data/islands";
import { CHARACTERS } from "@/data/characters";
import { useProgress } from "@/lib/use-progress";
import { IslandCat, LogoMark } from "./mascot";
import { hasAnyProgress, islandStars, nextLessonId, totalStars } from "@/lib/progress";
import { StarsRow } from "./stars-row";
import { Pictograph } from "./pictograph/glyphs";

export function HomeHub() {
  const { state, hydrated } = useProgress();
  const nextId = hydrated && state ? nextLessonId(state) : CHARACTERS[0].id;
  const next = CHARACTERS.find((c) => c.id === nextId) ?? CHARACTERS[0];
  const stars = hydrated && state ? totalStars(state) : null;
  const streak = hydrated && state ? state.streak : null;
  const started = hydrated && state ? hasAnyProgress(state) : false;
  const scroller = useRef<HTMLDivElement>(null);

  function scrollChars(dir: 1 | -1) {
    scroller.current?.scrollBy({ left: dir * 160, behavior: "smooth" });
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="grid items-center gap-4 rounded-[2rem] border-4 border-[#2A1F14] bg-[#FFE566] p-6 text-[#2A1F14] shadow-[8px_8px_0_#2A1F14] md:grid-cols-[1fr_auto] md:p-8">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <LogoMark className="h-16 w-16 md:h-20 md:w-20" />
            <p className="text-sm font-black tracking-wide text-teal-800">海外小孩的繁字貓島</p>
          </div>
          <h1 className="mt-1 text-4xl font-black md:text-5xl">跟小島貓學四十個象形字</h1>
          <p className="mt-2 max-w-xl text-lg font-medium text-teal-900">
            書面語、英文、粵拼。聽粵語讀書面語。沒有普通話，沒有簡體。
          </p>
          <p className="mt-2 max-w-xl text-sm font-bold text-teal-800">
            進度只存在這部裝置的瀏覽器裡。沒有帳號；清資料或換機就會沒有。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href={`/learn/${next.id}`}
              className="inline-flex h-12 min-w-11 items-center rounded-full border-4 border-[#2A1F14] bg-[#FF8FAB] px-5 text-lg font-black text-[#2A1F14] shadow-[4px_4px_0_#2A1F14]"
            >
              {started ? `繼續學「${next.char}」` : `開始學「${next.char}」`}
            </Link>
            <p className="text-sm font-bold text-teal-900">
              星星 {stars === null ? "—" : stars}／120 · 連續 {streak === null ? "—" : streak} 天
            </p>
          </div>
        </div>
        <IslandCat className="mx-auto h-32 w-32 md:h-44 md:w-44" waving />
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {ISLANDS.map((island) => {
          const stats = hydrated && state ? islandStars(state, island.id) : { earned: 0, total: 30 };
          const chars = CHARACTERS.filter((c) => c.island === island.id);
          return (
            <Link
              key={island.id}
              href={`/island/${island.id}`}
              className={`rounded-[2rem] border-4 border-[#2A1F14] bg-linear-to-br ${island.color} p-5 shadow-[6px_6px_0_#2A1F14]`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-3xl">{island.emoji}</p>
                  <h2 className="text-2xl font-black text-[#2A1F14]">{island.title}</h2>
                  <p className="text-sm font-bold text-teal-800">{island.titleEn}</p>
                </div>
                <StarsRow n={hydrated ? Math.min(3, Math.round((stats.earned / stats.total) * 3)) : 0} />
              </div>
              <p className="mt-3 font-serif text-2xl tracking-widest text-[#2A1F14]/80">
                {chars.map((c) => c.char).join(" ")}
              </p>
              <p className="mt-2 text-sm font-bold text-teal-900">
                {hydrated ? `${stats.earned}／${stats.total} 星` : "—／30 星"}
              </p>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        <Link href="/play/daily" className="rounded-3xl border-4 border-[#2A1F14] bg-white p-5 shadow-[4px_4px_0_#2A1F14]">
          <p className="text-lg font-black text-[#2A1F14]">每日三字加一詞</p>
          <p className="text-sm font-bold text-teal-700">Three characters + one word</p>
        </Link>
        <Link href="/play/match" className="rounded-3xl border-4 border-[#2A1F14] bg-white p-5 shadow-[4px_4px_0_#2A1F14]">
          <p className="text-lg font-black text-[#2A1F14]">看圖識字</p>
          <p className="text-sm font-bold text-teal-700">Match pictograph to character</p>
        </Link>
        <Link href="/play/bingo" className="rounded-3xl border-4 border-[#2A1F14] bg-white p-5 shadow-[4px_4px_0_#2A1F14]">
          <p className="text-lg font-black text-[#2A1F14]">字字雙連</p>
          <p className="text-sm font-bold text-teal-700">Connect two characters</p>
        </Link>
      </section>

      <section className="rounded-[2rem] border-4 border-[#2A1F14] bg-white p-4 shadow-[4px_4px_0_#2A1F14]">
        <p className="mb-3 text-sm font-black text-teal-800">四十個字都能看卡通。左右滑，或按兩邊的箭頭。</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="向左看更多字"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-[#2A1F14] bg-[#FFE566] text-xl font-black"
            onClick={() => scrollChars(-1)}
          >
            ←
          </button>
          <div ref={scroller} className="flex gap-3 overflow-x-auto">
            {CHARACTERS.map((c) => (
              <Link key={c.id} href={`/learn/${c.id}`} className="w-20 shrink-0 text-center">
                <Pictograph char={c.char} />
                <p className="mt-1 font-serif text-xl">{c.char}</p>
              </Link>
            ))}
          </div>
          <button
            type="button"
            aria-label="向右看更多字"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-[#2A1F14] bg-[#FFE566] text-xl font-black"
            onClick={() => scrollChars(1)}
          >
            →
          </button>
        </div>
      </section>
    </div>
  );
}
