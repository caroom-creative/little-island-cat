"use client";

import type { LessonStep } from "./progress";

export type ReelAct = "morph" | "life";

export type LessonCursor = {
  step: LessonStep;
  act: ReelAct;
  rung: number;
  beat: number;
};

const KEY = "zi-island-lesson-cursor-v1";

const DEFAULT: LessonCursor = { step: "morph", act: "morph", rung: 0, beat: 0 };

function readAll(): Record<string, LessonCursor> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, LessonCursor>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function loadLessonCursor(id: string): LessonCursor {
  const saved = readAll()[id];
  if (!saved) return { ...DEFAULT };
  return {
    step: saved.step === "card" || saved.step === "write" ? saved.step : "morph",
    act: saved.act === "life" ? "life" : "morph",
    rung: Math.min(2, Math.max(0, saved.rung ?? 0)),
    beat: Math.max(0, saved.beat ?? 0),
  };
}

export function saveLessonCursor(id: string, cursor: LessonCursor) {
  if (typeof window === "undefined") return;
  const all = readAll();
  all[id] = cursor;
  window.localStorage.setItem(KEY, JSON.stringify(all));
}
