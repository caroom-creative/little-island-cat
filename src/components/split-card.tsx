"use client";

import { highlightSentence } from "@/data/characters";
import { lookupWord, withGlossary } from "@/data/glossary";
import type { CharacterLesson } from "@/data/types";
import { SpeakButton } from "./speak-button";
import { Button } from "@/components/ui/button";

export function SplitCard({
  lesson,
  onDone,
}: {
  lesson: CharacterLesson;
  onDone: () => void;
}) {
  const parts = highlightSentence(lesson.sentence);
  const spoken = lesson.sentence.replace(/\{\{|\}\}/g, "");
  const words = withGlossary(lesson.words);

  return (
    <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col items-center justify-center rounded-[2rem] bg-white p-6 shadow-sm">
        <p className="font-serif text-[7rem] leading-none text-teal-950 md:text-[8rem]">{lesson.char}</p>
        <p className="mt-2 font-mono text-2xl tracking-wide text-teal-700">{lesson.jyutping}</p>
        <p className="text-lg text-stone-600">{lesson.english}</p>
        <SpeakButton text={lesson.char} label="讀這個字" clip={`char:${lesson.id}`} />
      </div>
      <div className="flex flex-col gap-4 rounded-[2rem] bg-teal-900 p-6 text-amber-50">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-amber-200">書面語</p>
          <p className="mt-2 text-2xl leading-relaxed md:text-3xl">
            {parts.map((p, i) =>
              p.hit ? (
                <mark key={i} className="rounded-md bg-amber-300 px-1 text-teal-950">
                  {p.text}
                </mark>
              ) : (
                <span key={i}>{p.text}</span>
              ),
            )}
          </p>
          <p className="mt-2 text-sm text-teal-100">{lesson.sentenceEn}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {words.map((w) => (
            <div key={w.text} className="flex min-h-11 items-center gap-2 rounded-2xl bg-teal-800 px-3 py-2">
              <div className="text-left">
                <p className="text-lg">{w.text}</p>
                <p className="font-mono text-xs text-amber-200">{w.jyutping}</p>
                <p className="text-xs text-teal-100">{w.english}</p>
              </div>
              {lookupWord(w.text) ? (
                <SpeakButton text={w.text} label="聽這個詞" clip={`word:${w.text}`} />
              ) : null}
            </div>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          <SpeakButton text={spoken} label="讀句子" clip={`sentence:${lesson.id}`} />
          <Button
            className="h-11 rounded-2xl bg-amber-300 px-5 text-teal-950 hover:bg-amber-200"
            onClick={onDone}
          >
            我會認了
          </Button>
        </div>
      </div>
    </div>
  );
}
