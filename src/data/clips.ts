import { CHARACTERS } from "./characters";
import { GLOSSARY } from "./glossary";
import { lifeCaption, morphCaption } from "./life-captions";

export type Clip = { id: string; text: string };

export function clipFile(id: string) {
  return `${id.replaceAll(":", "-")}.mp3`;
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
  for (const word of GLOSSARY) {
    clips.push({ id: `word:${word.text}`, text: word.text });
  }
  return clips;
}
