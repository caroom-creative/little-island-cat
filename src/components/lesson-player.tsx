"use client";

import { useState } from "react";
import Link from "next/link";
import type { CharacterLesson } from "@/data/types";
import { ISLANDS } from "@/data/islands";
import { SceneReel } from "./pictograph/scene-reel";
import { SplitCard } from "./split-card";
import { Tianzige } from "./tianzige";
import { useProgress } from "@/lib/use-progress";
import { StarsRow } from "./stars-row";
import { IslandCat } from "./mascot";

const STEPS = [
  { id: "morph", label: "象形" },
  { id: "card", label: "認字" },
  { id: "write", label: "寫字" },
] as const;

export function LessonPlayer({ lesson }: { lesson: CharacterLesson }) {
  const { state, mark } = useProgress();
  const [step, setStep] = useState<(typeof STEPS)[number]["id"]>("morph");
  const island = ISLANDS.find((i) => i.id === lesson.island);
  const stars = state?.stars[lesson.id] ?? 0;
  const finished = Boolean(state?.steps[lesson.id]?.morph && state?.steps[lesson.id]?.card && state?.steps[lesson.id]?.write);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-3">
        <Link href={`/island/${lesson.island}`} className="text-sm font-semibold text-teal-800">
          ← {island?.title}
        </Link>
        <h1 className="font-serif text-4xl text-teal-950">{lesson.char}</h1>
        <span className="font-mono text-teal-700">{lesson.jyutping}</span>
        <span className="text-stone-600">{lesson.english}</span>
        <StarsRow n={stars} />
      </div>
      <div className="flex gap-2">
        {STEPS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStep(s.id)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              step === s.id ? "bg-teal-800 text-white" : "bg-white text-teal-800"
            }`}
          >
            {s.label}
            {state?.steps[lesson.id]?.[s.id] ? " ✓" : ""}
          </button>
        ))}
      </div>

      {step === "morph" ? (
        <SceneReel
          key={lesson.id}
          lesson={lesson}
          onWatched={() => {
            mark(lesson.id, "morph");
            setStep("card");
          }}
        />
      ) : null}
      {step === "card" ? (
        <SplitCard
          lesson={lesson}
          onDone={() => {
            mark(lesson.id, "card");
            setStep("write");
          }}
        />
      ) : null}
      {step === "write" ? (
        <div className="rounded-[2rem] bg-white p-6 shadow-sm">
          <p className="mb-4 text-center text-teal-800">在米字格裡寫「{lesson.char}」</p>
          <Tianzige
            char={lesson.char}
            onComplete={() => {
              mark(lesson.id, "write");
            }}
          />
          {finished ? (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl bg-amber-100 p-5">
              <IslandCat className="h-20 w-20" waving />
              <p className="text-xl font-black text-teal-950">這個字學會了！</p>
              <div className="flex gap-2">
                <Link
                  href={`/island/${lesson.island}`}
                  className="inline-flex h-11 items-center rounded-2xl bg-teal-700 px-4 font-medium text-white hover:bg-teal-800"
                >
                  回島上
                </Link>
                <Link
                  href="/play/match"
                  className="inline-flex h-11 items-center rounded-2xl border border-teal-200 bg-white px-4 font-medium text-teal-900"
                >
                  看圖識字
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
