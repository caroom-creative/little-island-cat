import { CHARACTERS } from "./characters";
import { GLOSSARY } from "./glossary";
import { lifeCaption, morphCaption } from "./life-captions";

export type Clip = { id: string; text: string };

export function clipFile(id: string) {
  return `${id.replaceAll(":", "-")}.mp3`;
}

/** Glossary words plus every two-character (or longer) word taught on a lesson card. */
export function spokenWords(): string[] {
  const seen = new Set<string>();
  const words: string[] = [];
  function add(text: string) {
    if (seen.has(text)) return;
    seen.add(text);
    words.push(text);
  }
  for (const word of GLOSSARY) add(word.text);
  for (const lesson of CHARACTERS) {
    for (const word of lesson.words) add(word.text);
  }
  return words;
}

export function allClips(): Clip[] {
  const clips: Clip[] = [];
  for (const lesson of CHARACTERS) {
    clips.push({ id: `char:${lesson.id}`, text: lesson.char });
    clips.push({ id: `sentence:${lesson.id}`, text: lesson.sentence.replace(/\{\{|\}\}/g, "") });
    for (const rung of [0, 1, 2] as const) {
      const morph = morphCaption(lesson.char, rung, lesson.hint, lesson.hintEn);
      clips.push({ id: `scene:${lesson.id}:morph:${rung}`, text: morph.caption });
    }
    lesson.life.forEach((beat, i) => {
      const life = lifeCaption(lesson.char, beat.kind, lesson.english);
      clips.push({ id: `scene:${lesson.id}:life:${i}`, text: life.caption });
    });
  }
  for (const text of spokenWords()) {
    clips.push({ id: `word:${text}`, text });
  }
  return clips;
}
