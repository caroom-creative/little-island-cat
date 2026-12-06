"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { useProgress } from "@/lib/use-progress";
import { CHARACTERS } from "@/data/characters";
import { ISLANDS } from "@/data/islands";
import { islandStars, isLessonComplete, totalStars } from "@/lib/progress";
import { Button } from "./ui/button";

const GATE_KEY = "zi-island-parent-gate";
const STABLE_PUZZLE = { a: 6, b: 7, sum: 13 };

type Puzzle = { a: number; b: number; sum: number };

function randomPuzzle(): Puzzle {
  const a = 2 + Math.floor(Math.random() * 8);
  const b = 2 + Math.floor(Math.random() * 8);
  return { a, b, sum: a + b };
}

function gatePassed() {
  try {
    return sessionStorage.getItem(GATE_KEY) === "ok";
  } catch {
    return false;
  }
}

const puzzleListeners = new Set<() => void>();
let livePuzzle: Puzzle | null = null;

function subscribePuzzle(onChange: () => void) {
  puzzleListeners.add(onChange);
  return () => puzzleListeners.delete(onChange);
}

function readPuzzle() {
  if (!livePuzzle) livePuzzle = randomPuzzle();
  return livePuzzle;
}

function rerollPuzzle() {
  livePuzzle = randomPuzzle();
  puzzleListeners.forEach((fn) => fn());
}

export function ParentGate() {
  const puzzle = useSyncExternalStore(subscribePuzzle, readPuzzle, () => STABLE_PUZZLE);
  const passed = useSyncExternalStore(
    () => () => {},
    gatePassed,
    () => false,
  );
  const [value, setValue] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const { state, hydrated, reset } = useProgress();
  const open = unlocked || passed;

  const learnedCount = useMemo(
    () => (state ? CHARACTERS.filter((c) => isLessonComplete(state, c.id)).length : 0),
    [state],
  );
  const writeCount = useMemo(
    () => (state ? CHARACTERS.filter((c) => state.steps[c.id]?.write).length : 0),
    [state],
  );

  if (!open) {
    return (
      <div className="mx-auto max-w-md rounded-[2rem] bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black text-teal-950">家長閘門 · Parent gate</h1>
        <p className="mt-2 text-teal-800">先算一條加法，避免小孩誤入設定。</p>
        <p className="text-sm text-teal-700">Solve this sum so children do not open settings by accident.</p>
        <p className="mt-6 text-center font-serif text-5xl text-teal-950">
          {puzzle.a} + {puzzle.b} = ?
        </p>
        <input
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-4 h-12 w-full rounded-2xl border border-teal-200 px-4 text-center text-2xl"
          aria-label="答案 Answer"
        />
        {error ? <p className="mt-2 text-center text-rose-600">再試一次。 Try again.</p> : null}
        <button
          type="button"
          className="mt-4 h-11 w-full rounded-2xl bg-teal-700 font-medium text-white hover:bg-teal-800"
          onClick={() => {
            if (Number(value) === puzzle.sum) {
              try {
                sessionStorage.setItem(GATE_KEY, "ok");
              } catch {
                /* ignore */
              }
              setUnlocked(true);
            } else {
              setError(true);
              rerollPuzzle();
              setValue("");
            }
          }}
        >
          進入 · Enter
        </button>
      </div>
    );
  }

  const stars = hydrated && state ? totalStars(state) : 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-black text-teal-950">給家長 · For parents</h1>
        <p className="text-teal-700">進度只存在這部裝置的瀏覽器裡，沒有帳號。</p>
        <p className="text-sm text-teal-700">Progress stays on this device. There is no account.</p>
      </div>
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="font-bold text-teal-950">學習進度 · Progress</h2>
        <p className="text-teal-800">
          星星 {hydrated ? stars : "—"}／120 · 連續 {hydrated ? (state?.streak ?? 0) : "—"} 天 · 雙連勝場{" "}
          {hydrated ? (state?.bingoWins ?? 0) : "—"}
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-teal-800">
          <li>島星來自課堂：看完象形得 1 星，認字後已學會得 2 星，寫字再加第 3 星。聽粵語不加星。</li>
          <li>看圖識字是練習，本局分數不會加到島星。</li>
          <li>雙連勝場只在 8 對詞全部連上時加 1。半途離開不算勝。</li>
          <li>Island stars come from lessons. Picture-match is practice. A bingo win counts only when all 8 pairs are found.</li>
        </ul>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {ISLANDS.map((i) => {
            const s = hydrated && state ? islandStars(state, i.id) : { earned: 0, total: 30 };
            return (
              <li key={i.id} className="rounded-2xl bg-teal-50 px-3 py-2">
                {i.title} · {hydrated ? `${s.earned}/${s.total}` : "—"} 星
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-sm text-teal-700">
          已學會 {hydrated ? learnedCount : "—"}／40 字（象形＋認字）。已寫字 {hydrated ? writeCount : "—"}／40。
        </p>
        {confirmReset ? (
          <div className="mt-4 rounded-2xl bg-rose-50 p-3">
            <p className="text-sm font-bold text-rose-800">真的要清除這部裝置的進度？ This cannot be undone.</p>
            <div className="mt-2 flex gap-2">
              <Button
                variant="destructive"
                className="h-11 rounded-2xl"
                onClick={() => {
                  reset();
                  setConfirmReset(false);
                }}
              >
                確定清除
              </Button>
              <Button variant="outline" className="h-11 rounded-2xl" onClick={() => setConfirmReset(false)}>
                取消
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="destructive" className="mt-4 h-11 rounded-2xl" onClick={() => setConfirmReset(true)}>
            清除本機進度
          </Button>
        )}
      </section>
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="font-bold text-teal-950">語音 · Audio</h2>
        <p className="mt-2 text-teal-800">朗讀是預錄粵語，不是瀏覽器聲線。沒有普通話，沒有簡體。</p>
        <p className="text-sm text-teal-700">Read-aloud uses pre-recorded Cantonese audio files.</p>
      </section>
      <section className="rounded-[2rem] bg-white p-5 text-sm leading-relaxed text-teal-900 shadow-sm">
        <h2 className="text-base font-bold text-teal-950">資料與授權</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>粵拼來自 rime-cantonese（CC BY 4.0）。</li>
          <li>
            寫字跟香港小學筆順。已核對火、心、門、馬、鳥、魚、象：現有筆畫順序已是港課常見寫法（門從左豎起筆）。舟改為長橫最後。龜、蟲維持 Make Me a Hanzi 的
            18 筆外形，沒有重畫成部分課本的 16 筆字形。筆畫外形受 Arphic Public License 約束，見倉庫內 ARPHICPL.TXT。與台灣手寫若有差異，本課跟香港。
          </li>
          <li>「象」在部分字源標為形聲，本課仍當象形來教。</li>
          <li>兒童書面語句子為原創。沒有搬用香港教育局字詞表全文。</li>
          <li>正式版沒有帳號、沒有伺服器、朗讀用預錄音檔。</li>
        </ul>
      </section>
    </div>
  );
}
