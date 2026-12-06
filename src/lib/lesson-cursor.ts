"use client";

import type { LessonStep } from "./progress";

export type ReelAct = "morph" | "life";

export type LessonCursor = {
  step: LessonStep;
  act: ReelAct;
  rung: number;
  beat: number;
};

export const KEY = "zi-island-lesson-cursor-v1";
const EVENT = "zi-island-lesson-cursor";

export const DEFAULT_CURSOR: LessonCursor = { step: "morph", act: "morph", rung: 0, beat: 0 };

const snapshots: Record<string, LessonCursor> = {};
let cachedRaw: string | null | undefined;
let cachedAll: Record<string, LessonCursor> = {};

function readAll(): Record<string, LessonCursor> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cachedRaw) return cachedAll;
    cachedRaw = raw;
    if (!raw) {
      cachedAll = {};
      return cachedAll;
    }
    const parsed = JSON.parse(raw) as Record<string, LessonCursor>;
    cachedAll = parsed && typeof parsed === "object" ? parsed : {};
    return cachedAll;
  } catch {
    cachedRaw = null;
    cachedAll = {};
    return cachedAll;
  }
}

function sameCursor(a: LessonCursor, b: LessonCursor) {
  return a.step === b.step && a.act === b.act && a.rung === b.rung && a.beat === b.beat;
}

export function loadLessonCursor(id: string): LessonCursor {
  const saved = readAll()[id];
  const next: LessonCursor = saved
    ? {
        step: saved.step === "card" || saved.step === "write" ? saved.step : "morph",
        act: saved.act === "life" ? "life" : "morph",
        rung: Math.min(2, Math.max(0, saved.rung ?? 0)),
        beat: Math.max(0, saved.beat ?? 0),
      }
    : { ...DEFAULT_CURSOR };
  const prev = snapshots[id];
  if (prev && sameCursor(prev, next)) return prev;
  snapshots[id] = next;
  return next;
}

export function subscribeLessonCursor(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function emit() {
  window.dispatchEvent(new Event(EVENT));
}

export function saveLessonCursor(id: string, cursor: LessonCursor) {
  if (typeof window === "undefined") return;
  const all = { ...readAll(), [id]: cursor };
  const raw = JSON.stringify(all);
  window.localStorage.setItem(KEY, raw);
  cachedRaw = raw;
  cachedAll = all;
  snapshots[id] = cursor;
  emit();
}

export function resetLessonCursors() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  cachedRaw = null;
  cachedAll = {};
  for (const id of Object.keys(snapshots)) delete snapshots[id];
  emit();
}
