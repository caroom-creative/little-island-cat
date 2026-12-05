"use client";

import { CHARACTERS, COMPOUNDS } from "@/data/characters";
import { ISLAND_ORDER } from "@/data/islands";
import type { IslandId } from "@/data/types";

export type LessonStep = "morph" | "card" | "write";

export type ProgressState = {
  stars: Record<string, number>;
  steps: Record<string, Partial<Record<LessonStep, boolean>>>;
  streak: number;
  lastPlayDate: string | null;
  daily: {
    date: string;
    charIds: string[];
    wordText: string;
    done: string[];
  } | null;
  bingoWins: number;
};

export const KEY = "zi-island-progress-v1";

export const EMPTY: ProgressState = {
  stars: {},
  steps: {},
  streak: 0,
  lastPlayDate: null,
  daily: null,
  bingoWins: 0,
};

export const DEFAULT_DAILY = {
  date: "",
  charIds: ["ri", "jyut", "seoi"],
  wordText: "日月",
  done: [] as string[],
};

let cachedRaw: string | null | undefined;
let cachedState: ProgressState = EMPTY;

function today() {
  return new Date().toISOString().slice(0, 10);
}

function seed(date: string) {
  let h = 0;
  for (let i = 0; i < date.length; i++) h = (h * 31 + date.charCodeAt(i)) >>> 0;
  return () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return h / 0xffffffff;
  };
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = EMPTY;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as ProgressState;
    cachedState = {
      ...EMPTY,
      ...parsed,
      stars: parsed.stars ?? {},
      steps: parsed.steps ?? {},
    };
    return cachedState;
  } catch {
    cachedRaw = null;
    cachedState = EMPTY;
    return cachedState;
  }
}

export function saveProgress(state: ProgressState) {
  const raw = JSON.stringify(state);
  window.localStorage.setItem(KEY, raw);
  cachedRaw = raw;
  cachedState = state;
}

export function touchStreak(state: ProgressState): ProgressState {
  const d = today();
  if (state.lastPlayDate === d) return state;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const y = yesterday.toISOString().slice(0, 10);
  const streak = state.lastPlayDate === y ? state.streak + 1 : 1;
  return { ...state, streak, lastPlayDate: d };
}

export function markStep(state: ProgressState, id: string, step: LessonStep): ProgressState {
  const next = touchStreak({
    ...state,
    steps: {
      ...state.steps,
      [id]: { ...state.steps[id], [step]: true },
    },
  });
  const done = next.steps[id];
  const complete = Boolean(done?.morph && done?.card && done?.write);
  const stars = { ...next.stars };
  if (complete) stars[id] = Math.max(stars[id] ?? 0, 3);
  else stars[id] = Math.max(stars[id] ?? 0, Object.values(done ?? {}).filter(Boolean).length);
  return { ...next, stars };
}

export function addBingoWin(state: ProgressState): ProgressState {
  return touchStreak({ ...state, bingoWins: state.bingoWins + 1 });
}

export function resetProgress() {
  window.localStorage.removeItem(KEY);
  cachedRaw = null;
  cachedState = EMPTY;
}

export function isLessonComplete(state: ProgressState, id: string) {
  const s = state.steps[id];
  return Boolean(s?.morph && s?.card && s?.write);
}

export function islandStars(state: ProgressState, island: IslandId) {
  const chars = CHARACTERS.filter((c) => c.island === island);
  const earned = chars.reduce((n, c) => n + (state.stars[c.id] ?? 0), 0);
  return { earned, total: chars.length * 3 };
}

export function totalStars(state: ProgressState) {
  return Object.values(state.stars).reduce((a, b) => a + b, 0);
}

export function ensureDaily(state: ProgressState): ProgressState {
  const d = today();
  if (state.daily?.date === d) return state;
  const rand = seed(d);
  const incomplete = CHARACTERS.filter((c) => !isLessonComplete(state, c.id));
  const pool = incomplete.length >= 3 ? incomplete : CHARACTERS;
  const picked: string[] = [];
  const copy = [...pool];
  while (picked.length < 3 && copy.length) {
    const i = Math.floor(rand() * copy.length);
    picked.push(copy.splice(i, 1)[0].id);
  }
  const word = COMPOUNDS[Math.floor(rand() * COMPOUNDS.length)];
  return {
    ...state,
    daily: { date: d, charIds: picked, wordText: word.text, done: [] },
  };
}

export function markDailyItem(state: ProgressState, item: string): ProgressState {
  const cur = ensureDaily(state);
  if (!cur.daily || cur.daily.done.includes(item)) return cur;
  return { ...cur, daily: { ...cur.daily, done: [...cur.daily.done, item] } };
}

export function nextLessonId(state: ProgressState) {
  for (const island of ISLAND_ORDER) {
    const next = CHARACTERS.find((c) => c.island === island && !isLessonComplete(state, c.id));
    if (next) return next.id;
  }
  return CHARACTERS[0].id;
}
