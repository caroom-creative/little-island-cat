"use client";

import { useEffect, useState } from "react";
import type { CharacterLesson } from "@/data/types";
import { lifeCaption, morphCaption } from "@/data/life-captions";
import { BronzeGlyph, Pictograph } from "./glyphs";
import { LifeScene } from "./life-scene";
import { SpeakButton } from "@/components/speak-button";
import type { ReelAct } from "@/lib/lesson-cursor";
import { NatureCta, NatureQuiet } from "@/components/nature";
import { cn } from "@/lib/utils";

const RUNGS = ["pictograph", "bronze", "modern"] as const;

export function SceneReel({
  lesson,
  act,
  rung,
  beat,
  onAct,
  onRung,
  onBeat,
  onWatched,
}: {
  lesson: CharacterLesson;
  act: ReelAct;
  rung: number;
  beat: number;
  onAct: (act: ReelAct) => void;
  onRung: (rung: number) => void;
  onBeat: (beat: number) => void;
  onWatched: () => void;
}) {
  const [seenRung, setSeenRung] = useState(rung);
  const [seenBeat, setSeenBeat] = useState(act === "life" ? beat : -1);

  useEffect(() => {
    setSeenRung((n) => Math.max(n, rung));
  }, [rung]);
  useEffect(() => {
    if (act === "life") setSeenBeat((n) => Math.max(n, beat));
  }, [act, beat]);

  const lastLife = act === "life" && beat === lesson.life.length - 1;
  const currentBeat = lesson.life[Math.min(beat, lesson.life.length - 1)];
  const morph = morphCaption(lesson.char, (rung === 1 ? 1 : rung === 2 ? 2 : 0) as 0 | 1 | 2, lesson.hint, lesson.hintEn);
  const life = lifeCaption(lesson.char, currentBeat.kind, lesson.english);
  const caption = act === "morph" ? morph.caption : life.caption;
  const captionEn = act === "morph" ? morph.captionEn : life.captionEn;
  const hint =
    act === "life" && lastLife
      ? "讀完、說完，再按「看完了，去認字」。"
      : "這一頁不會自己跳。讀完、說完，再按下一幕。";

  function goPrev() {
    if (act === "life") {
      if (beat > 0) onBeat(beat - 1);
      else {
        onAct("morph");
        onRung(2);
      }
      return;
    }
    onRung(Math.max(0, rung - 1));
  }

  function goNext() {
    if (act === "morph") {
      if (rung < 2) onRung(rung + 1);
      else {
        onAct("life");
        onBeat(0);
      }
      return;
    }
    if (beat < lesson.life.length - 1) onBeat(beat + 1);
    else onWatched();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-ink/80">{act === "morph" ? "象形演變 Pictograph morph" : "生活畫面 Life scenes"}</p>
        <div className="flex gap-1">
          {(act === "morph" ? RUNGS : lesson.life).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`第 ${i + 1} 幕`}
              disabled={act === "morph" ? i > seenRung : i > seenBeat}
              onClick={() => (act === "morph" ? onRung(i) : onBeat(i))}
              className="flex h-11 w-11 items-center justify-center disabled:opacity-40"
            >
              <span
                className={cn(
                  "h-3 w-7 rounded-full",
                  (act === "morph" ? i === rung : i === beat) ? "bg-water" : "bg-white",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm font-bold text-mute">{hint}</p>

      {act === "morph" ? (
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          {RUNGS.map((id, i) => (
            <button
              key={id}
              type="button"
              disabled={i > seenRung}
              onClick={() => onRung(i)}
              className={cn(
                "overflow-hidden rounded-[1.75rem] transition duration-200",
                i === rung ? "scale-[1.02] ring-4 ring-sun" : "opacity-80 ring-4 ring-transparent",
                i > seenRung && "cursor-not-allowed opacity-50",
              )}
            >
              {i === 0 ? (
                <Pictograph char={lesson.char} />
              ) : i === 1 ? (
                <BronzeGlyph char={lesson.char} />
              ) : (
                <div className="flex aspect-square items-center justify-center rounded-[1.75rem] bg-white">
                  <span className="font-serif text-7xl text-ink md:text-8xl">{lesson.char}</span>
                </div>
              )}
              <p className="bg-mint py-1 text-center text-xs font-extrabold text-ink">
                {i === 0 ? "圖" : i === 1 ? "古" : "今"}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <LifeScene lesson={lesson} beat={currentBeat} />
      )}

      <div className="nature-card p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xl font-semibold text-ink md:text-2xl">{caption}</p>
            <p className="mt-1 text-sm text-mute">{captionEn}</p>
          </div>
          <SpeakButton text={caption} clip={`scene:${lesson.id}:${act}:${act === "morph" ? rung : beat}`} />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-2">
        <NatureQuiet onClick={goPrev} disabled={act === "morph" && rung === 0}>
          上一幕
        </NatureQuiet>
        <NatureCta onClick={goNext}>{lastLife ? "看完了，去認字" : "下一幕"}</NatureCta>
      </div>
    </div>
  );
}
