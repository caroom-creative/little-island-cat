"use client";

import { useState } from "react";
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

  const lastLife = act === "life" && beat === lesson.life.length - 1;
  const currentBeat = lesson.life[beat];
  const caption = act === "morph" ? lesson.hint : currentBeat.caption;
  const captionEn = act === "morph" ? lesson.hintEn : currentBeat.captionEn;

  function goPrev() {
    if (act === "life") {
      if (beat > 0) setBeat((n) => n - 1);
      else {
        setAct("morph");
        setRung(2);
      }
      return;
    }
    setRung((n) => Math.max(0, n - 1));
  }

  function goNext() {
    if (act === "morph") {
      if (rung < 2) setRung((n) => n + 1);
      else {
        setAct("life");
        setBeat(0);
      }
      return;
    }
    if (beat < lesson.life.length - 1) setBeat((n) => n + 1);
    else onWatched();
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-teal-900">
          {act === "morph" ? "象形演變 Pictograph morph" : "生活畫面 Life scenes"}
        </p>
        <div className="flex gap-1">
          {(act === "morph" ? RUNGS : lesson.life).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`第 ${i + 1} 幕`}
              onClick={() => (act === "morph" ? setRung(i) : setBeat(i))}
              className={`h-3 w-7 rounded-full border-2 border-[#2A1F14] ${(act === "morph" ? i === rung : i === beat) ? "bg-[#2EC4B6]" : "bg-white"}`}
            />
          ))}
        </div>
      </div>

      <p className="text-sm font-bold text-teal-800">這一頁不會自己跳。讀完、說完，再按下一幕。</p>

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

      <div className="rounded-3xl border-4 border-[#2A1F14] bg-white p-4 shadow-[4px_4px_0_#2A1F14]">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xl font-semibold text-teal-950 md:text-2xl">{caption}</p>
            <p className="mt-1 text-sm text-teal-700">{captionEn}</p>
          </div>
          <SpeakButton text={caption} />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-2">
        <button
          type="button"
          className="h-12 rounded-full border-4 border-[#2A1F14] bg-white px-5 text-lg font-black text-[#2A1F14] shadow-[4px_4px_0_#2A1F14] disabled:opacity-40"
          onClick={goPrev}
          disabled={act === "morph" && rung === 0}
        >
          上一幕
        </button>
        <button
          type="button"
          className="h-12 rounded-full border-4 border-[#2A1F14] bg-[#FF8FAB] px-6 text-lg font-black text-[#2A1F14] shadow-[4px_4px_0_#2A1F14]"
          onClick={goNext}
        >
          {lastLife ? "看完了，去認字" : "下一幕"}
        </button>
      </div>
    </div>
  );
}
