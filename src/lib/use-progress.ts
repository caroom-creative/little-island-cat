"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  EMPTY,
  KEY,
  loadProgress,
  markDailyItem,
  markStep,
  saveProgress,
  type LessonStep,
  type ProgressState,
  addBingoWin,
  ensureDaily as rollDaily,
  resetProgress,
} from "./progress";
import { resetLessonCursors } from "./lesson-cursor";

const EVENT = "zi-island-progress";

function subscribe(onChange: () => void) {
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

function write(state: ProgressState) {
  const prev = typeof window === "undefined" ? "" : window.localStorage.getItem(KEY);
  const next = JSON.stringify(state);
  if (prev === next) return;
  saveProgress(state);
  emit();
}

export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function useProgress() {
  const state = useSyncExternalStore(subscribe, loadProgress, () => EMPTY);
  const hydrated = useHydrated();

  const update = useCallback((fn: (s: ProgressState) => ProgressState) => {
    write(fn(loadProgress()));
  }, []);

  const mark = useCallback((id: string, step: LessonStep) => update((s) => markStep(s, id, step)), [update]);
  const completeDaily = useCallback((item: string) => update((s) => markDailyItem(s, item)), [update]);
  const winBingo = useCallback(() => update((s) => addBingoWin(s)), [update]);
  const ensureDaily = useCallback(() => update((s) => rollDaily(s)), [update]);
  const reset = useCallback(() => {
    resetProgress();
    resetLessonCursors();
    emit();
  }, []);

  return {
    state,
    hydrated,
    mark,
    completeDaily,
    winBingo,
    reset,
    ensureDaily,
  };
}
