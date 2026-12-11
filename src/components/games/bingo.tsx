"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CLOSED_WORDS } from "@/data/bingo";
import { SpeakButton } from "@/components/speak-button";
import { IslandCat } from "@/components/mascot";
import { useHydrated, useProgress } from "@/lib/use-progress";
import { Celebrate, NatureCta, NatureQuiet, PageHeader } from "@/components/nature";
import {
  isSoundUnlocked,
  nextEnterHost,
  playHost,
  playHostThenRead,
  playSting,
  subscribeSound,
  unlockPracticeSound,
} from "@/lib/practice-sound";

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
  const greeted = useRef(false);
  const unlocked = useSyncExternalStore(subscribeSound, isSoundUnlocked, () => false);

  if (ready && pairs === FIRST_DEAL.pairs) {
    setDeal(deal());
  }

  useEffect(() => {
    if (!ready || !unlocked || greeted.current) return;
    greeted.current = true;
    if (picked.length || found.length) return;
    void playHost(nextEnterHost()).then(() => playHost("bingo-start"));
  }, [ready, unlocked, picked.length, found.length]);

  const map = useMemo(() => {
    const m = new Map<string, string>();
    for (const w of pairs) m.set(w.text, w.english);
    return m;
  }, [pairs]);

  function tap(i: number) {
    unlockPracticeSound();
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
      playSting("sun");
      void (async () => {
        await playHostThenRead("bingo-pair", `word:${hit}`);
        if (nextFound.length === pairs.length) {
          playSting("win");
          await playHost("bingo-win");
        }
      })();
      if (nextFound.length === pairs.length) {
        setMessage("Bingo！全部連上了。");
        setSpeakIndex(0);
        winBingo();
      }
    } else {
      setMessage("這兩個字還不成詞，再試。");
      playSting("peach");
      void playHost("bingo-miss");
      window.setTimeout(() => {
        setPicked((cur) => (cur.length === 2 && cur[0] === next[0] && cur[1] === next[1] ? [] : cur));
      }, 500);
    }
  }

  const won = found.length === pairs.length;
  const speakWord = found[speakIndex];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="字字雙連" english="Connect two characters that make a word." />
      <p className="text-lg font-bold text-ink">{message}</p>
      <div className="grid grid-cols-4 gap-2 md:gap-3">
        {tiles.map((ch, i) => {
          const active = picked.includes(i);
          const taken = claimed.includes(i);
          return (
            <button
              key={`${ch}-${i}`}
              type="button"
              onClick={() => tap(i)}
              className={`nature-card aspect-square min-h-11 font-serif text-3xl text-ink transition duration-200 active:scale-[0.98] sm:text-4xl md:text-5xl ${
                taken ? "bg-mint" : active ? "bg-sun" : "bg-white"
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {pairs.map((w) =>
          found.includes(w.text) ? (
            <span key={w.text} className="flex items-center gap-1 rounded-full bg-mint py-1 pr-1 pl-3 text-sm font-bold text-ink">
              {w.text} · {w.english}
              <SpeakButton text={w.text} label={`聽「${w.text}」`} clip={`word:${w.text}`} compact />
            </span>
          ) : (
            <span key={w.text} className="rounded-full bg-white px-3 py-1 text-sm font-bold text-mute">
              ？？
            </span>
          ),
        )}
      </div>
      {won ? (
        <Celebrate>
          <IslandCat className="h-20 w-20" waving />
          <p className="font-extrabold text-ink">全部連上了！這局算一場雙連勝。</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {speakWord ? <SpeakButton text={speakWord} clip={`word:${speakWord}`} /> : null}
            {speakIndex < found.length - 1 ? (
              <NatureQuiet onClick={() => setSpeakIndex((n) => n + 1)}>下一個詞</NatureQuiet>
            ) : null}
            <NatureCta
              onClick={() => {
                setDeal(deal());
                setPicked([]);
                setFound([]);
                setClaimed([]);
                setSpeakIndex(0);
                setMessage("點兩個字，組成一個詞。");
                void playHost("bingo-start");
              }}
            >
              再來一局
            </NatureCta>
          </div>
        </Celebrate>
      ) : null}
    </div>
  );
}
