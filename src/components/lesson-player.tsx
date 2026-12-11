"use client";

import { useSyncExternalStore } from "react";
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
import { BackLink, Celebrate, NatureCta, NatureQuiet } from "./nature";
import { Pictograph } from "./pictograph/glyphs";
import { SpeakButton } from "./speak-button";
import { cn } from "@/lib/utils";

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
  const cardDone = Boolean(state?.steps[lesson.id]?.card);
  const morphDone = Boolean(state?.steps[lesson.id]?.morph);

  function update(patch: Partial<typeof cursor>) {
    saveLessonCursor(lesson.id, { ...loadLessonCursor(lesson.id), ...patch });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <BackLink href={`/island/${lesson.island}`}>{island?.title}</BackLink>
        <div className="w-14">
          <Pictograph char={lesson.char} />
        </div>
        <h1 className="font-serif text-4xl text-ink">{lesson.char}</h1>
        <span className="font-heading font-mono text-mute">{lesson.jyutping}</span>
        <span className="text-mute">{lesson.english}</span>
        <StarsRow n={hydrated ? stars : 0} />
        {learned ? <span className="rounded-full bg-mint px-3 py-1 text-sm font-bold text-ink">已學會</span> : null}
      </div>

      <div className="flex gap-2" aria-label="課堂步驟">
        {STEPS.map((s, i) => {
          const active = cursor.step === s.id;
          const done = Boolean(state?.steps[lesson.id]?.[s.id]);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => update({ step: s.id })}
              className={cn(
                "min-h-11 flex-1 rounded-full px-3 text-sm font-extrabold sm:flex-none sm:px-4",
                active ? "bg-sun text-ink shadow-[0_6px_16px_rgba(255,212,59,0.35)]" : "bg-white text-ink/70",
              )}
            >
              {i + 1} {s.label}
              {s.id === "write" ? "（可選）" : ""}
              {done ? " ✓" : ""}
            </button>
          );
        })}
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
            <Celebrate>
              <IslandCat className="h-20 w-20" waving />
              <p className="text-xl font-extrabold text-ink">這個字學會了！</p>
              <p className="text-sm font-bold text-ink/70">寫字可以再加一顆星，不是必須的。</p>
              <div className="flex flex-wrap justify-center gap-2">
                <NatureQuiet href={`/island/${lesson.island}`}>回島上</NatureQuiet>
                <NatureCta onClick={() => update({ step: "write" })}>去寫字，加一星</NatureCta>
              </div>
            </Celebrate>
          ) : cardDone && !morphDone ? (
            <Celebrate>
              <p className="text-lg font-extrabold text-ink">認字好了。</p>
              <p className="text-sm font-bold text-ink/70">看完象形，這個字才算學會。</p>
              <NatureCta onClick={() => update({ step: "morph" })}>去看象形</NatureCta>
            </Celebrate>
          ) : null}
        </div>
      ) : null}
      {cursor.step === "write" ? (
        <div className="nature-card p-6">
          <p className="mb-2 text-center font-bold text-ink">在米字格裡寫「{lesson.char}」</p>
          <p className="mb-4 text-center text-sm font-bold text-mute">跟香港小學筆順寫。寫好了可以加一顆星。</p>
          <div className="mb-4 flex justify-center">
            <SpeakButton text={lesson.char} label="讀這個字" clip={`char:${lesson.id}`} />
          </div>
          <Tianzige
            char={lesson.char}
            onComplete={() => {
              mark(lesson.id, "write");
            }}
          />
          {wrote ? (
            <div className="mt-6">
              <Celebrate>
                <IslandCat className="h-20 w-20" waving />
                <p className="text-xl font-extrabold text-ink">
                  {stars >= 3 ? "寫好了，3 星！" : "寫好了。象形和認字完成後，這顆星才算第三星。"}
                </p>
                <NatureCta href={`/island/${lesson.island}`}>回島上</NatureCta>
              </Celebrate>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
