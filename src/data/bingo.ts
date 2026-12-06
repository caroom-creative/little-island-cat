import { GLOSSARY } from "./glossary";
import { CHARACTERS } from "./characters";
import type { Word } from "./types";

export const CLOSED_WORDS: Word[] = GLOSSARY;

export function charByGlyph(glyph: string) {
  return CHARACTERS.find((c) => c.char === glyph);
}

export function splitWord(word: Word) {
  return [...word.text];
}
