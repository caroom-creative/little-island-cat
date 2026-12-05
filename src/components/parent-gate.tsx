"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@/lib/use-progress";
import { CHARACTERS } from "@/data/characters";
import { ISLANDS } from "@/data/islands";
import { islandStars, totalStars } from "@/lib/progress";
import { ensureVoicesLoaded, speechStatus } from "@/lib/speech";
import { Button } from "./ui/button";

export function ParentGate() {
  const puzzle = { a: 3, b: 5, sum: 8 };
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const { state, reset } = useProgress();
  const [speech, setSpeech] = useState(speechStatus());

  useEffect(() => {
    ensureVoicesLoaded(() => setSpeech(speechStatus()));
  }, []);

  if (!open) {
    return (
      <div className="mx-auto max-w-md rounded-[2rem] bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-black text-teal-950">家長閘門</h1>
        <p className="mt-2 text-teal-800">先算一條加法，避免小孩誤入設定。</p>
        <p className="mt-6 text-center font-serif text-5xl text-teal-950">
          {puzzle.a} + {puzzle.b} = ?
        </p>
        <input
          inputMode="numeric"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="mt-4 h-12 w-full rounded-2xl border border-teal-200 px-4 text-center text-2xl"
          aria-label="答案"
        />
        {error ? <p className="mt-2 text-center text-rose-600">再試一次。</p> : null}
        <button
          type="button"
          className="mt-4 h-11 w-full rounded-2xl bg-teal-700 font-medium text-white hover:bg-teal-800"
          onClick={() => {
            if (Number(value) === puzzle.sum) setOpen(true);
            else setError(true);
          }}
        >
          進入
        </button>
      </div>
    );
  }

  const stars = state ? totalStars(state) : 0;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-black text-teal-950">給家長</h1>
        <p className="text-teal-700">進度只存在這部裝置的瀏覽器裡，沒有帳號。</p>
      </div>
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="font-bold text-teal-950">學習進度</h2>
        <p className="text-teal-800">
          星星 {stars}／120 · 連續 {state?.streak ?? 0} 天 · 雙連勝場 {state?.bingoWins ?? 0}
        </p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {ISLANDS.map((i) => {
            const s = state ? islandStars(state, i.id) : { earned: 0, total: 30 };
            return (
              <li key={i.id} className="rounded-2xl bg-teal-50 px-3 py-2">
                {i.title} · {s.earned}/{s.total} 星
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-sm text-teal-700">
          已完成 {CHARACTERS.filter((c) => state?.steps[c.id]?.write).length}／40 字的寫字。
        </p>
        <Button variant="destructive" className="mt-4 h-11 rounded-2xl" onClick={reset}>
          清除本機進度
        </Button>
      </section>
      <section className="rounded-[2rem] bg-white p-5 shadow-sm">
        <h2 className="font-bold text-teal-950">語音</h2>
        <p className="mt-2 text-teal-800">
          {speech.supported
            ? speech.cantonese
              ? `這個瀏覽器有粵語聲線：${speech.voiceName}。`
              : "這個瀏覽器沒有粵語聲線。畫面永遠顯示粵拼；可在 Chrome 安裝「Google 粤語（香港）」或在 iOS 開啟 Sinji。"
            : "這個瀏覽器不支援朗讀。請看粵拼。"}
        </p>
      </section>
      <section className="rounded-[2rem] bg-white p-5 text-sm leading-relaxed text-teal-900 shadow-sm">
        <h2 className="text-base font-bold text-teal-950">資料與授權</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>粵拼來自 rime-cantonese（CC BY 4.0）。</li>
          <li>筆順 JSON 來自 hanzi-writer-data／Make Me a Hanzi，筆順依中國大陸規範，與台灣／香港手寫習慣或有差異。</li>
          <li>筆順字形資料受 Arphic Public License 約束，見倉庫內 ARPHICPL.TXT。</li>
          <li>「象」在 Make Me a Hanzi 標為形聲，本課仍當象形來教。</li>
          <li>兒童書面語句子為原創。沒有搬用香港教育局字詞表全文。</li>
          <li>正式版沒有帳號、沒有伺服器、沒有付費語音。</li>
        </ul>
      </section>
    </div>
  );
}
