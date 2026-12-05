"use client";

import { useMemo, useState } from "react";
import { CHARACTERS } from "@/data/characters";
import { Pictograph } from "@/components/pictograph/glyphs";
import { Button } from "@/components/ui/button";
import { SpeakButton } from "@/components/speak-button";
import { useProgress } from "@/lib/use-progress";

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
  const { mark } = useProgress();
  const [round, setRound] = useState(FIRST_ROUND);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const correct = picked === round.answer.id;
  const done = picked !== null;

  const feedback = useMemo(() => {
    if (!done) return "看圖，選正確的字。";
    return correct ? "對了！" : `這是「${round.answer.char}」。`;
  }, [correct, done, round.answer.char]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-black text-teal-950">看圖識字</h1>
          <p className="text-teal-700">Match the pictograph to the character.</p>
        </div>
        <p className="rounded-full bg-white px-4 py-2 font-bold text-teal-800">星 {score}</p>
      </div>
      <div className="mx-auto w-full max-w-sm">
        <Pictograph char={round.answer.char} />
      </div>
      <p className="text-center text-lg text-teal-900">{feedback}</p>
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
                setPicked(opt.id);
                if (opt.id === round.answer.id) {
                  setScore((n) => n + 1);
                  mark(opt.id, "card");
                }
              }}
              className={`rounded-3xl border-4 bg-white py-6 font-serif text-5xl transition ${
                state === "right"
                  ? "border-emerald-400 bg-emerald-50"
                  : state === "wrong"
                    ? "border-rose-400 bg-rose-50"
                    : "border-transparent hover:border-teal-200"
              }`}
            >
              {opt.char}
            </button>
          );
        })}
      </div>
      {done ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <SpeakButton text={round.answer.char} />
          <p className="font-mono text-teal-800">{round.answer.jyutping}</p>
          <p className="text-teal-700">{round.answer.english}</p>
          <Button
            className="h-11 rounded-2xl bg-teal-700 px-5 text-white hover:bg-teal-800"
            onClick={() => {
              setRound(pickRound(round.answer.id));
              setPicked(null);
            }}
          >
            下一題
          </Button>
        </div>
      ) : null}
    </div>
  );
}
