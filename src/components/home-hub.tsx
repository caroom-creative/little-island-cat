"use client";

import { useRef } from "react";
import Link from "next/link";
import { ISLANDS } from "@/data/islands";
import { CHARACTERS } from "@/data/characters";
import { useProgress } from "@/lib/use-progress";
import { IslandCat } from "./mascot";
import { hasAnyProgress, islandStars, nextLessonId, totalStars } from "@/lib/progress";
import { StarsRow } from "./stars-row";
import { Pictograph } from "./pictograph/glyphs";
import { Chip, LeafBar, NatureCard, NatureCta } from "./nature";

const PLAY = [
  { href: "/play/daily", title: "每日三字加一詞", english: "Three characters + one word" },
  { href: "/play/match", title: "看圖識字", english: "Match pictograph to character" },
  { href: "/play/bingo", title: "字字雙連", english: "Connect two characters" },
];

export function HomeHub() {
  const { state, hydrated } = useProgress();
  const nextId = hydrated && state ? nextLessonId(state) : CHARACTERS[0].id;
  const next = CHARACTERS.find((c) => c.id === nextId) ?? CHARACTERS[0];
  const stars = hydrated && state ? totalStars(state) : null;
  const streak = hydrated && state ? state.streak : null;
  const started = hydrated && state ? hasAnyProgress(state) : false;
  const scroller = useRef<HTMLDivElement>(null);

  function scrollChars(dir: 1 | -1) {
    const el = scroller.current;
    if (!el) return;
    const tile = el.querySelector("a");
    const step = (tile?.getBoundingClientRect().width ?? 96) + 12;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="nature-card overflow-hidden bg-linear-to-br from-sky via-white to-lemon p-6 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-6 md:p-8">
        <div>
          <p className="text-sm font-bold tracking-wide text-ink/70">海外小孩的繁字貓島</p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-pretty text-ink sm:text-3xl md:text-5xl">跟小島貓學四十個象形字</h1>
          <p className="mt-2 max-w-xl text-base font-medium text-ink/80 md:text-lg">書面語、英文、粵拼。聽粵語讀書面語。沒有普通話，沒有簡體。</p>
          <p className="mt-2 hidden max-w-xl text-sm font-bold text-mute sm:block">進度只存在這部裝置的瀏覽器裡。沒有帳號；清資料或換機就會沒有。</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <NatureCta href={`/learn/${next.id}`}>{started ? `繼續學「${next.char}」` : `開始學「${next.char}」`}</NatureCta>
            <Chip>星星 {stars === null ? "—" : stars}／120</Chip>
            <Chip>連續 {streak === null ? "—" : streak} 天</Chip>
          </div>
        </div>
        <div className="mt-4 flex items-end justify-center gap-3 md:mt-0">
          <div className="w-20 md:w-32">
            <Pictograph char={next.char} />
          </div>
          <IslandCat className="h-20 w-20 md:h-40 md:w-40" waving />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 md:gap-4">
        {ISLANDS.map((island) => {
          const stats = hydrated && state ? islandStars(state, island.id) : { earned: 0, total: 30 };
          const chars = CHARACTERS.filter((c) => c.island === island.id);
          return (
            <NatureCard key={island.id} href={`/island/${island.id}`} className={`bg-linear-to-br ${island.color} p-3 sm:p-5`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{island.title}</h2>
                  <p className="font-heading text-xs font-bold text-mute sm:text-sm">{island.titleEn}</p>
                </div>
                <StarsRow n={hydrated ? Math.min(3, Math.round((stats.earned / stats.total) * 3)) : 0} />
              </div>
              <p className="mt-2 font-serif text-lg leading-snug tracking-wide text-ink/80 sm:mt-3 sm:text-2xl sm:tracking-[0.2em]">
                {chars.map((c) => c.char).join(" ")}
              </p>
              <LeafBar value={hydrated ? stats.earned : 0} max={stats.total} />
              <p className="mt-2 text-sm font-bold text-ink/80">{hydrated ? `${stats.earned}／${stats.total} 星` : "—／30 星"}</p>
            </NatureCard>
          );
        })}
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {PLAY.map((item) => (
          <NatureCard key={item.href} href={item.href} className="p-5">
            <p className="text-lg font-extrabold text-ink">{item.title}</p>
            <p className="font-heading text-sm font-bold text-mute">{item.english}</p>
          </NatureCard>
        ))}
      </section>

      <section className="nature-card p-4">
        <p className="mb-3 text-sm font-bold text-ink/70">四十個字都能看卡通。左右滑，或按兩邊的箭頭。</p>
        <div className="relative">
          <button
            type="button"
            aria-label="向左看更多字"
            className="absolute top-1/2 left-0 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-xl font-extrabold text-ink shadow-[0_6px_16px_rgba(255,212,59,0.35)]"
            onClick={() => scrollChars(-1)}
          >
            ←
          </button>
          <div
            ref={scroller}
            className="flex gap-3 overflow-x-auto scroll-smooth px-14 py-1 snap-x snap-mandatory [scrollbar-width:thin] [mask-image:linear-gradient(to_right,transparent,black_3.5rem,black_calc(100%-3.5rem),transparent)]"
          >
            {CHARACTERS.map((c) => (
              <Link key={c.id} href={`/learn/${c.id}`} className="w-24 shrink-0 snap-start overflow-hidden text-center">
                <Pictograph char={c.char} />
                <p className="mt-1 font-serif text-2xl text-ink">{c.char}</p>
              </Link>
            ))}
          </div>
          <button
            type="button"
            aria-label="向右看更多字"
            className="absolute top-1/2 right-0 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-xl font-extrabold text-ink shadow-[0_6px_16px_rgba(255,212,59,0.35)]"
            onClick={() => scrollChars(1)}
          >
            →
          </button>
        </div>
      </section>
    </div>
  );
}
