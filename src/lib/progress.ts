"use client";

import { CHARACTERS } from "@/data/characters";
import { GLOSSARY } from "@/data/glossary";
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

export function hkToday() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Hong_Kong" });
}

export function hkYesterday() {
  const [y, m, d] = hkToday().split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10);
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
  const d = hkToday();
  if (state.lastPlayDate === d) return state;
  const y = hkYesterday();
  const streak = state.lastPlayDate === y ? state.streak + 1 : 1;
  return { ...state, streak, lastPlayDate: d };
}

export function starsFromSteps(done?: Partial<Record<LessonStep, boolean>>) {
  if (done?.morph && done?.card && done?.write) return 3;
  if (done?.morph && done?.card) return 2;
  if (done?.morph) return 1;
  return 0;
}

export function markStep(state: ProgressState, id: string, step: LessonStep): ProgressState {
  const next = touchStreak({
    ...state,
    steps: {
      ...state.steps,
      [id]: { ...state.steps[id], [step]: true },
    },
  });
  const stars = { ...next.stars };
  stars[id] = Math.max(stars[id] ?? 0, starsFromSteps(next.steps[id]));
  const withStars = { ...next, stars };
  if (withStars.daily?.charIds.includes(id)) return markDailyItem(withStars, id);
  return withStars;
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
  return Boolean(s?.morph && s?.card);
}

export function hasAnyProgress(state: ProgressState) {
  return totalStars(state) > 0 || Object.keys(state.steps).length > 0;
}

export function islandStars(state: ProgressState, island: IslandId) {
  const chars = CHARACTERS.filter((c) => c.island === island);
  const earned = chars.reduce((n, c) => n + (state.stars[c.id] ?? 0), 0);
  return { earned, total: chars.length * 3 };
}

export function totalStars(state: ProgressState) {
  return Object.values(state.stars).reduce((a, b) => a + b, 0);
}

function shufflePick<T>(items: T[], rand: () => number) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ensureDaily(state: ProgressState): ProgressState {
  const d = hkToday();
  if (state.daily?.date === d && GLOSSARY.some((w) => w.text === state.daily?.wordText)) return state;
  const rand = seed(d);
  const word = GLOSSARY[Math.floor(rand() * GLOSSARY.length)] ?? GLOSSARY[0];
  const fromWord = [...word.text]
    .map((g) => CHARACTERS.find((c) => c.char === g)?.id)
    .filter((id): id is string => Boolean(id));
  const used = new Set(fromWord);
  const incomplete = CHARACTERS.filter((c) => !used.has(c.id) && !isLessonComplete(state, c.id));
  const rest = incomplete.length ? incomplete : CHARACTERS.filter((c) => !used.has(c.id));
  const third = rest.length ? rest[Math.floor(rand() * rest.length)].id : CHARACTERS[0].id;
  const charIds = shufflePick([...fromWord, third], rand).slice(0, 3);
  return {
    ...state,
    daily: { date: d, charIds, wordText: word.text, done: [] },
  };
}

export function markDailyItem(state: ProgressState, item: string): ProgressState {
  const today = hkToday();
  const wasToday = state.daily?.date === today;
  const cur = ensureDaily(state);
  if (!wasToday) return cur;
  if (!cur.daily || cur.daily.done.includes(item)) return cur;
  return touchStreak({ ...cur, daily: { ...cur.daily, done: [...cur.daily.done, item] } });
}

export function nextLessonId(state: ProgressState) {
  for (const island of ISLAND_ORDER) {
    const next = CHARACTERS.find((c) => c.island === island && !isLessonComplete(state, c.id));
    if (next) return next.id;
  }
  return CHARACTERS[0].id;
}
