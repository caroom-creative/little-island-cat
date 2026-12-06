"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import type { CharacterLesson } from "@/data/types";
import { ISLANDS } from "@/data/islands";
import { SceneReel } from "./pictograph/scene-reel";
import { SplitCard } from "./split-card";
import { Tianzige } from "./tianzige";
import { useHydrated, useProgress } from "@/lib/use-progress";
import { StarsRow } from "./stars-row";
import { IslandCat } from "./mascot";
import { isLessonComplete } from "@/lib/progress";
import {
  DEFAULT_CURSOR,
  loadLessonCursor,
  saveLessonCursor,
  subscribeLessonCursor,
  type ReelAct,
} from "@/lib/lesson-cursor";

const STEPS = [
  { id: "morph", label: "象形" },
  { id: "card", label: "認字" },
  { id: "write", label: "寫字" },
] as const;

export function LessonPlayer({ lesson }: { lesson: CharacterLesson }) {
  const { state, mark } = useProgress();
  const hydrated = useHydrated();
  const cursor = useSyncExternalStore(
    subscribeLessonCursor,
    () => loadLessonCursor(lesson.id),
    () => DEFAULT_CURSOR,
  );
  const island = ISLANDS.find((i) => i.id === lesson.island);
  const stars = state?.stars[lesson.id] ?? 0;
  const learned = state ? isLessonComplete(state, lesson.id) : false;
  const wrote = Boolean(state?.steps[lesson.id]?.write);

  function update(patch: Partial<typeof cursor>) {
    saveLessonCursor(lesson.id, { ...loadLessonCursor(lesson.id), ...patch });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/island/${lesson.island}`}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-teal-800"
        >
          ← {island?.title}
        </Link>
        <h1 className="font-serif text-4xl text-teal-950">{lesson.char}</h1>
        <span className="font-mono text-teal-700">{lesson.jyutping}</span>
        <span className="text-stone-600">{lesson.english}</span>
        <StarsRow n={hydrated ? stars : 0} />
        {learned ? <span className="rounded-full bg-emerald-200 px-3 py-1 text-sm font-bold text-emerald-900">已學會</span> : null}
      </div>
      <div className="flex gap-2">
        {STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => update({ step: s.id })}
            className={`min-h-11 rounded-full px-4 text-sm font-bold ${
              cursor.step === s.id ? "bg-teal-800 text-white" : "bg-white text-teal-800"
            }`}
          >
            {s.label}
            {state?.steps[lesson.id]?.[s.id] ? " ✓" : ""}
          </button>
        ))}
      </div>

      {cursor.step === "morph" ? (
        <SceneReel
          lesson={lesson}
          act={cursor.act}
          rung={cursor.rung}
          beat={cursor.beat}
          onAct={(act: ReelAct) => update({ act })}
          onRung={(rung) => update({ rung })}
          onBeat={(beat) => update({ beat })}
          onWatched={() => {
            mark(lesson.id, "morph");
            update({ step: "card" });
          }}
        />
      ) : null}
      {cursor.step === "card" ? (
        <div className="flex flex-col gap-4">
          <SplitCard
            lesson={lesson}
            onDone={() => {
              mark(lesson.id, "card");
            }}
          />
          {learned ? (
            <div className="flex flex-col items-center gap-3 rounded-3xl bg-amber-100 p-5">
              <IslandCat className="h-20 w-20" waving />
              <p className="text-xl font-black text-teal-950">這個字學會了！</p>
              <p className="text-sm font-bold text-teal-800">寫字可以再加一顆星，不是必須的。</p>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/island/${lesson.island}`}
                  className="inline-flex h-11 items-center rounded-2xl bg-teal-700 px-4 font-medium text-white hover:bg-teal-800"
                >
                  回島上
                </Link>
                <button
                  type="button"
                  className="inline-flex h-11 items-center rounded-2xl border border-teal-200 bg-white px-4 font-medium text-teal-900"
                  onClick={() => update({ step: "write" })}
                >
                  去寫字，加一星
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
      {cursor.step === "write" ? (
        <div className="rounded-[2rem] bg-white p-6 shadow-sm">
          <p className="mb-2 text-center text-teal-800">在米字格裡寫「{lesson.char}」</p>
          <p className="mb-4 text-center text-sm font-bold text-teal-700">跟香港小學筆順寫。寫好了可以加一顆星。</p>
          <Tianzige
            char={lesson.char}
            onComplete={() => {
              mark(lesson.id, "write");
            }}
          />
          {wrote ? (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl bg-amber-100 p-5">
              <IslandCat className="h-20 w-20" waving />
              <p className="text-xl font-black text-teal-950">
                {stars >= 3 ? "寫好了，3 星！" : "寫好了。象形和認字完成後，這顆星才算第三星。"}
              </p>
              <Link
                href={`/island/${lesson.island}`}
                className="inline-flex h-11 items-center rounded-2xl bg-teal-700 px-4 font-medium text-white hover:bg-teal-800"
              >
                回島上
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
