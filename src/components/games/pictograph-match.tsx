"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CHARACTERS } from "@/data/characters";
import { Pictograph } from "@/components/pictograph/glyphs";
import { SpeakButton } from "@/components/speak-button";
import { IslandCat } from "@/components/mascot";
import { Chip, NatureCta, PageHeader } from "@/components/nature";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-progress";
import {
  isSoundUnlocked,
  nextEnterHost,
  playHost,
  playHostThenRead,
  playSting,
  subscribeSound,
  unlockPracticeSound,
} from "@/lib/practice-sound";

function pickRound(exclude?: string, random = Math.random) {
  const pool = CHARACTERS.filter((c) => c.id !== exclude);
  const answer = pool[Math.floor(random() * pool.length)];
  const others = CHARACTERS.filter((c) => c.id !== answer.id)
    .sort(() => random() - 0.5)
    .slice(0, 3);
  const options = [...others, answer].sort(() => random() - 0.5);
  return { answer, options };
}

const FIRST_ROUND = {
  answer: CHARACTERS.find((c) => c.id === "hau") ?? CHARACTERS[0],
  options: ["hau", "ri", "seoi", "jan"]
    .map((id) => CHARACTERS.find((c) => c.id === id)!)
    .filter(Boolean),
};

export function PictographMatch() {
  const [round, setRound] = useState(FIRST_ROUND);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const ready = useHydrated();
  const greeted = useRef(false);
  const lastRound = useRef<string | null>(null);
  const unlocked = useSyncExternalStore(subscribeSound, isSoundUnlocked, () => false);

  if (ready && round === FIRST_ROUND) {
    setRound(pickRound());
  }

  const correct = picked === round.answer.id;
  const done = picked !== null;

  useEffect(() => {
    if (!unlocked) return;
    if (!greeted.current) {
      greeted.current = true;
      lastRound.current = round.answer.id;
      if (picked == null) {
        void playHost(nextEnterHost()).then(() => playHost("match-prompt"));
      }
      return;
    }
    if (lastRound.current === round.answer.id) return;
    lastRound.current = round.answer.id;
    void playHost("match-prompt");
  }, [unlocked, round.answer.id, picked]);

  const feedback = useMemo(() => {
    if (!done) return "看圖，選正確的字。";
    return correct ? "對了！" : `這是「${round.answer.char}」。`;
  }, [correct, done, round.answer.char]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <PageHeader title="看圖識字" english="Match the pictograph to the character." />
          <p className="mt-1 text-sm font-bold text-mute">本局分數只是練習，不會加到島上的星。</p>
        </div>
        <Chip>本局 {score}</Chip>
      </div>
      <div className="mx-auto w-full max-w-[13.5rem] md:max-w-sm">
        <Pictograph char={round.answer.char} />
      </div>
      <p className="text-center text-lg font-bold text-ink">{feedback}</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {round.options.map((opt) => {
          const state =
            picked == null
              ? "idle"
              : opt.id === round.answer.id
                ? "right"
                : opt.id === picked
                  ? "wrong"
                  : "idle";
          return (
            <button
              key={opt.id}
              type="button"
              disabled={done}
              onClick={() => {
                unlockPracticeSound();
                setPicked(opt.id);
                const right = opt.id === round.answer.id;
                if (right) setScore((n) => n + 1);
                playSting(right ? "sun" : "peach");
                void playHostThenRead(right ? "match-yes" : "match-no", `char:${round.answer.id}`);
              }}
              className={cn(
                "nature-card min-h-11 py-4 font-serif text-4xl text-ink transition duration-200 active:scale-[0.98] md:py-6 md:text-5xl",
                state === "right" && "bg-mint ring-4 ring-leaf",
                state === "wrong" && "bg-peach ring-4 ring-flame",
              )}
            >
              {opt.char}
            </button>
          );
        })}
      </div>
      {done ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {correct ? <IslandCat className="h-16 w-16" waving /> : null}
          <SpeakButton text={round.answer.char} label="讀這個字" clip={`char:${round.answer.id}`} />
          <p className="font-heading font-mono text-mute">{round.answer.jyutping}</p>
          <p className="text-mute">{round.answer.english}</p>
          <NatureCta
            onClick={() => {
              unlockPracticeSound();
              setRound(pickRound(round.answer.id));
              setPicked(null);
            }}
          >
            下一題
          </NatureCta>
        </div>
      ) : null}
    </div>
  );
}
