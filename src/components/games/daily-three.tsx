"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { CHARACTERS } from "@/data/characters";
import { GLOSSARY } from "@/data/glossary";
import { useProgress } from "@/lib/use-progress";
import { Pictograph } from "@/components/pictograph/glyphs";
import { SpeakButton } from "@/components/speak-button";
import { StarsRow } from "@/components/stars-row";
import { IslandCat } from "@/components/mascot";
import { hkToday, isLessonComplete } from "@/lib/progress";
import { Celebrate, NatureCta, PageHeader } from "@/components/nature";
import {
  isSoundUnlocked,
  nextEnterHost,
  playHost,
  playHostThenRead,
  playSting,
  subscribeSound,
  unlockPracticeSound,
} from "@/lib/practice-sound";

export function DailyThree() {
  const { state, hydrated, ensureDaily, completeDaily } = useProgress();
  const greeted = useRef(false);
  const unlocked = useSyncExternalStore(subscribeSound, isSoundUnlocked, () => false);

  useEffect(() => {
    if (hydrated) ensureDaily();
  }, [hydrated, ensureDaily]);

  useEffect(() => {
    if (!hydrated || !state.daily || state.daily.date !== hkToday()) return;
    if (!unlocked || greeted.current) return;
    const charsReady = state.daily.charIds
      .map((id) => CHARACTERS.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
    const wordReady = GLOSSARY.find((w) => w.text === state.daily?.wordText) ?? GLOSSARY[0];
    const done =
      charsReady.every((c) => state.daily?.done.includes(c.id)) && state.daily.done.includes(wordReady.text);
    greeted.current = true;
    if (done) return;
    void playHost(nextEnterHost()).then(() => playHost("daily-intro"));
  }, [hydrated, state.daily, unlocked]);

  if (!hydrated || !state.daily || state.daily.date !== hkToday()) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="每日三字加一詞" english="Three characters and one word today." />
        <p className="text-mute">正在準備今日的字……</p>
      </div>
    );
  }

  const daily = state.daily;
  const chars = daily.charIds
    .map((id) => CHARACTERS.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const word = GLOSSARY.find((w) => w.text === daily.wordText) ?? GLOSSARY[0];
  const allDone = chars.every((c) => daily.done.includes(c.id)) && daily.done.includes(word.text);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="每日三字加一詞" english="Three characters and one word today." />
      <p className="text-sm font-bold text-mute">連續學習 {state.streak} 天 · 加一詞由今日三字組成</p>
      <div className="grid gap-4 md:grid-cols-3">
        {chars.map((c) => {
          const done = daily.done.includes(c.id) || isLessonComplete(state, c.id);
          return (
            <div key={c.id} className="nature-card p-4">
              <Link href={`/learn/${c.id}`} className="block" onClick={() => completeDaily(c.id)}>
                <Pictograph char={c.char} />
                <div className="mt-3 flex items-center justify-between">
                  <p className="font-serif text-4xl text-ink">{c.char}</p>
                  <StarsRow n={state.stars[c.id] ?? 0} />
                </div>
                <p className="font-heading font-mono text-mute">{c.jyutping}</p>
                <p className="text-sm text-mute">{c.english}</p>
                <p className="mt-2 text-sm font-bold text-ink/70">{done ? "今日已看" : "去上課"}</p>
              </Link>
              <div className="mt-3">
                <SpeakButton text={c.char} label="讀這個字" clip={`char:${c.id}`} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="nature-card bg-linear-to-br from-lemon to-mint p-6">
        <p className="font-heading text-xs font-bold tracking-[0.2em] text-mute uppercase">加一詞</p>
        <p className="mt-2 font-serif text-5xl text-ink">{word.text}</p>
        <p className="font-heading font-mono text-lg text-mute">{word.jyutping}</p>
        <p className="text-mute">{word.english}</p>
        <div className="mt-4">
          <SpeakButton text={word.text} label="聽這個詞" clip={`word:${word.text}`} />
        </div>
        <NatureCta
          className="mt-4"
          onClick={() => {
            unlockPracticeSound();
            const finishing =
              chars.every((c) => daily.done.includes(c.id) || isLessonComplete(state, c.id)) &&
              !daily.done.includes(word.text);
            completeDaily(word.text);
            playSting("sun");
            void (async () => {
              await playHostThenRead("daily-word", `word:${word.text}`);
              if (finishing) {
                playSting("win");
                await playHost("daily-done");
              }
            })();
          }}
        >
          {daily.done.includes(word.text) ? "已讀完這個詞" : "我讀完了"}
        </NatureCta>
      </div>
      {allDone ? (
        <Celebrate>
          <IslandCat className="h-20 w-20" waving />
          <p className="text-lg font-extrabold text-ink">今日的三字加一詞完成了！</p>
        </Celebrate>
      ) : null}
    </div>
  );
}
