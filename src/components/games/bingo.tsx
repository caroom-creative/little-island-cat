"use client";

import { useMemo, useState } from "react";
import { CLOSED_WORDS } from "@/data/bingo";
import { Button } from "@/components/ui/button";
import { SpeakButton } from "@/components/speak-button";
import { useHydrated, useProgress } from "@/lib/use-progress";

function shuffle<T>(arr: T[], random = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function deal(random = Math.random) {
  const pairs = shuffle(CLOSED_WORDS, random).slice(0, 8);
  const tiles = shuffle(
    pairs.flatMap((w) => [...w.text]),
    random,
  );
  return { pairs, tiles };
}

const FIRST_DEAL = {
  pairs: CLOSED_WORDS.slice(0, 8),
  tiles: CLOSED_WORDS.slice(0, 8).flatMap((w) => [...w.text]),
};

export function BingoBoard() {
  const { winBingo } = useProgress();
  const ready = useHydrated();
  const [{ pairs, tiles }, setDeal] = useState(FIRST_DEAL);
  const [picked, setPicked] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [claimed, setClaimed] = useState<number[]>([]);
  const [message, setMessage] = useState("點兩個字，組成一個詞。");
  const [speakIndex, setSpeakIndex] = useState(0);

  if (ready && pairs === FIRST_DEAL.pairs) {
    setDeal(deal());
  }

  const map = useMemo(() => {
    const m = new Map<string, string>();
    for (const w of pairs) m.set(w.text, w.english);
    return m;
  }, [pairs]);

  function tap(i: number) {
    if (claimed.includes(i)) return;
    if (picked.includes(i)) {
      setPicked(picked.filter((x) => x !== i));
      return;
    }
    const next = [...picked, i].slice(-2);
    setPicked(next);
    if (next.length < 2) return;
    const word = tiles[next[0]] + tiles[next[1]];
    const rev = tiles[next[1]] + tiles[next[0]];
    const hit = map.has(word) ? word : map.has(rev) ? rev : null;
    if (hit && !found.includes(hit)) {
      const nextFound = [...found, hit];
      setFound(nextFound);
      setClaimed((c) => [...c, ...next]);
      setMessage(`連上了「${hit}」！`);
      setPicked([]);
      if (nextFound.length === pairs.length) {
        setMessage("Bingo！全部連上了。");
        setSpeakIndex(0);
        winBingo();
      }
    } else {
      setMessage("這兩個字還不成詞，再試。");
      window.setTimeout(() => {
        setPicked((cur) => (cur.length === 2 && cur[0] === next[0] && cur[1] === next[1] ? [] : cur));
      }, 500);
    }
  }

  const won = found.length === pairs.length;
  const speakWord = found[speakIndex];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-black text-teal-950">字字雙連</h1>
        <p className="text-teal-700">Connect two characters that make a word.</p>
      </div>
      <p className="text-lg text-teal-900">{message}</p>
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {tiles.map((ch, i) => {
          const active = picked.includes(i);
          const taken = claimed.includes(i);
          return (
            <button
              key={`${ch}-${i}`}
              type="button"
              onClick={() => tap(i)}
              className={`aspect-square min-h-11 rounded-3xl font-serif text-4xl md:text-5xl ${
                taken
                  ? "bg-emerald-200 text-emerald-900"
                  : active
                    ? "bg-amber-300 text-teal-950"
                    : "bg-white text-teal-950 shadow-sm"
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {pairs.map((w) => (
          <span
            key={w.text}
            className={`rounded-full px-3 py-1 text-sm ${found.includes(w.text) ? "bg-emerald-200 text-emerald-900" : "bg-white text-teal-800"}`}
          >
            {found.includes(w.text) ? `${w.text} · ${w.english}` : "？？"}
          </span>
        ))}
      </div>
      {won ? (
        <div className="flex flex-wrap items-center gap-3 rounded-3xl bg-amber-200 p-4">
          <p className="font-bold text-teal-950">全部連上了！這局算一場雙連勝。</p>
          {speakWord ? (
            <SpeakButton text={speakWord} clip={`word:${speakWord}`} />
          ) : null}
          {speakIndex < found.length - 1 ? (
            <Button
              variant="outline"
              className="h-11 rounded-2xl"
              onClick={() => setSpeakIndex((n) => n + 1)}
            >
              下一個詞
            </Button>
          ) : null}
          <Button
            className="h-11 rounded-2xl bg-teal-700 text-white hover:bg-teal-800"
            onClick={() => {
              setDeal(deal());
              setPicked([]);
              setFound([]);
              setClaimed([]);
              setSpeakIndex(0);
              setMessage("點兩個字，組成一個詞。");
            }}
          >
            再來一局
          </Button>
        </div>
      ) : null}
    </div>
  );
}
