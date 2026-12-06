"use client";

import { highlightSentence } from "@/data/characters";
import { lookupWord, withGlossary } from "@/data/glossary";
import type { CharacterLesson } from "@/data/types";
import { SpeakButton } from "./speak-button";
import { NatureCta } from "./nature";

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
      <div className="nature-card flex flex-col items-center justify-center p-6">
        <p className="font-serif text-[7rem] leading-none text-ink md:text-[8rem]">{lesson.char}</p>
        <p className="mt-2 font-heading font-mono text-2xl tracking-wide text-mute">{lesson.jyutping}</p>
        <p className="text-lg text-mute">{lesson.english}</p>
        <div className="mt-3">
          <SpeakButton text={lesson.char} label="讀這個字" clip={`char:${lesson.id}`} />
        </div>
      </div>
      <div className="nature-card flex flex-col gap-4 bg-linear-to-br from-lemon/80 to-mint/60 p-6">
        <div>
          <p className="font-heading text-xs font-bold tracking-[0.2em] text-mute uppercase">書面語</p>
          <p className="mt-2 text-2xl leading-relaxed text-ink md:text-3xl">
            {parts.map((p, i) =>
              p.hit ? (
                <mark key={i} className="rounded-md bg-sun px-1 text-ink">
                  {p.text}
                </mark>
              ) : (
                <span key={i}>{p.text}</span>
              ),
            )}
          </p>
          <p className="mt-2 text-sm text-mute">{lesson.sentenceEn}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {words.map((w) => (
            <div key={w.text} className="flex min-h-11 items-center gap-2 rounded-2xl bg-white/90 px-3 py-2">
              <div className="text-left">
                <p className="text-lg text-ink">{w.text}</p>
                <p className="font-heading font-mono text-xs text-mute">{w.jyutping}</p>
                <p className="text-xs text-mute">{w.english}</p>
              </div>
              {lookupWord(w.text) ? <SpeakButton text={w.text} label="聽這個詞" clip={`word:${w.text}`} /> : null}
            </div>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          <SpeakButton text={spoken} label="讀句子" clip={`sentence:${lesson.id}`} />
          <NatureCta onClick={onDone}>我會認了</NatureCta>
        </div>
      </div>
    </div>
  );
}
