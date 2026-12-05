"use client";

import { useEffect, useState } from "react";
import type { CharacterLesson } from "@/data/types";
import { BronzeGlyph, Pictograph } from "./glyphs";
import { LifeScene } from "./life-scene";
import { SpeakButton } from "@/components/speak-button";

const RUNGS = ["pictograph", "bronze", "modern"] as const;

export function SceneReel({
  lesson,
  onWatched,
}: {
  lesson: CharacterLesson;
  onWatched: () => void;
}) {
  const [rung, setRung] = useState(0);
  const [beat, setBeat] = useState(0);
  const [act, setAct] = useState<"morph" | "life">("morph");

  useEffect(() => {
    if (act !== "morph") return;
    const t = window.setTimeout(() => {
      if (rung < 2) setRung((n) => n + 1);
      else setAct("life");
    }, 1800);
    return () => window.clearTimeout(t);
  }, [act, rung]);

  useEffect(() => {
    if (act !== "life") return;
    const t = window.setTimeout(() => {
      setBeat((n) => (n + 1) % lesson.life.length);
    }, 3200);
    return () => window.clearTimeout(t);
  }, [act, beat, lesson.life.length]);

  const currentBeat = lesson.life[beat];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-teal-900">
          {act === "morph" ? "象形演變 Pictograph morph" : "生活畫面 Life scenes"}
        </p>
        <div className="flex gap-1">
          {(act === "morph" ? RUNGS : lesson.life).map((_, i) => (
            <span
              key={i}
              className={`h-2 w-6 rounded-full ${(act === "morph" ? i === rung : i === beat) ? "bg-teal-600" : "bg-teal-200"}`}
            />
          ))}
        </div>
      </div>

      {act === "morph" ? (
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          {RUNGS.map((id, i) => (
            <button
              key={id}
              type="button"
              onClick={() => setRung(i)}
              className={`overflow-hidden rounded-3xl ring-4 transition ${
                i === rung ? "ring-amber-400 scale-[1.02]" : "ring-transparent opacity-80"
              }`}
            >
              {i === 0 ? (
                <Pictograph char={lesson.char} />
              ) : i === 1 ? (
                <BronzeGlyph char={lesson.char} />
              ) : (
                <div className="flex aspect-square items-center justify-center rounded-[40px] border-8 border-[#2A1F14] bg-white">
                  <span className="font-serif text-7xl text-[#2A1F14] md:text-8xl">{lesson.char}</span>
                </div>
              )}
              <p className="bg-[#2A1F14] py-1 text-center text-xs font-black text-[#FFE566]">
                {i === 0 ? "圖" : i === 1 ? "古" : "今"}
              </p>
            </button>
          ))}
        </div>
      ) : (
        <LifeScene lesson={lesson} beat={currentBeat} />
      )}

      <div className="rounded-3xl bg-white/80 p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xl font-semibold text-teal-950 md:text-2xl">
              {act === "morph" ? lesson.hint : currentBeat.caption}
            </p>
            <p className="mt-1 text-sm text-teal-700">
              {act === "morph" ? lesson.hintEn : currentBeat.captionEn}
            </p>
          </div>
          <SpeakButton text={act === "morph" ? lesson.hint : currentBeat.caption} />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-2">
        <button
          type="button"
          className="h-11 rounded-2xl border border-teal-200 bg-white px-4 font-medium text-teal-900"
          onClick={() => {
            if (act === "life") {
              setBeat((n) => (n - 1 + lesson.life.length) % lesson.life.length);
            } else setRung((n) => Math.max(0, n - 1));
          }}
        >
          上一幕
        </button>
        <button
          type="button"
          className="h-11 rounded-2xl bg-teal-700 px-5 font-medium text-white hover:bg-teal-800"
          onClick={() => {
            if (act === "morph") {
              if (rung < 2) setRung((n) => n + 1);
              else setAct("life");
            } else if (beat < lesson.life.length - 1) {
              setBeat((n) => n + 1);
            } else {
              onWatched();
            }
          }}
        >
          {act === "life" && beat === lesson.life.length - 1 ? "看完了，去認字" : "下一幕"}
        </button>
      </div>
    </div>
  );
}
