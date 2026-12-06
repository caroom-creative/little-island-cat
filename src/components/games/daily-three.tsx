"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CHARACTERS } from "@/data/characters";
import { GLOSSARY } from "@/data/glossary";
import { useProgress } from "@/lib/use-progress";
import { Pictograph } from "@/components/pictograph/glyphs";
import { SpeakButton } from "@/components/speak-button";
import { StarsRow } from "@/components/stars-row";
import { hkToday, isLessonComplete } from "@/lib/progress";

export function DailyThree() {
  const { state, hydrated, ensureDaily, completeDaily } = useProgress();

  useEffect(() => {
    if (hydrated) ensureDaily();
  }, [hydrated, ensureDaily]);

  if (!hydrated || !state.daily || state.daily.date !== hkToday()) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-black text-teal-950">每日三字加一詞</h1>
        <p className="text-teal-700">正在準備今日的字……</p>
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
      <div>
        <h1 className="text-3xl font-black text-teal-950">每日三字加一詞</h1>
        <p className="text-teal-700">Three characters and one word today.</p>
        <p className="mt-1 text-sm text-teal-600">連續學習 {state.streak} 天 · 加一詞由今日三字組成</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {chars.map((c) => {
          const done = daily.done.includes(c.id) || isLessonComplete(state, c.id);
          return (
            <Link
              key={c.id}
              href={`/learn/${c.id}`}
              onClick={() => completeDaily(c.id)}
              className="rounded-[2rem] bg-white p-4 shadow-sm ring-2 ring-teal-100"
            >
              <Pictograph char={c.char} />
              <div className="mt-3 flex items-center justify-between">
                <p className="font-serif text-4xl">{c.char}</p>
                <StarsRow n={state.stars[c.id] ?? 0} />
              </div>
              <p className="font-mono text-teal-700">{c.jyutping}</p>
              <p className="text-sm text-stone-600">{c.english}</p>
              <p className="mt-2 text-sm font-semibold text-teal-800">{done ? "今日已看" : "去上課"}</p>
            </Link>
          );
        })}
      </div>
      <div className="rounded-[2rem] bg-teal-900 p-6 text-amber-50">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200">加一詞</p>
        <p className="mt-2 font-serif text-5xl">{word.text}</p>
        <p className="font-mono text-lg text-amber-200">{word.jyutping}</p>
        <p className="text-teal-100">{word.english}</p>
        <div className="mt-4">
          <SpeakButton text={word.text} clip={`word:${word.text}`} />
        </div>
        <button
          type="button"
          className="mt-4 min-h-11 rounded-2xl bg-amber-300 px-4 py-2 font-semibold text-teal-950"
          onClick={() => completeDaily(word.text)}
        >
          {daily.done.includes(word.text) ? "已讀完這個詞" : "我讀完了"}
        </button>
      </div>
      {allDone ? (
        <p className="rounded-3xl bg-amber-200 p-4 text-center text-lg font-bold text-teal-950">
          今日的三字加一詞完成了！
        </p>
      ) : null}
    </div>
  );
}
