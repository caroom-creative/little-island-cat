import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { CHARACTERS } from "../src/data/characters";
import { allClips, clipFile, spokenWords } from "../src/data/clips";
import { HOST_LINES, PRACTICE_STINGS } from "../src/data/practice-cues";

const words = spokenWords();
assert.ok(words.includes("日出"), "sunrise word must be spoken");
assert.ok(words.includes("日月"), "glossary word must be spoken");

for (const lesson of CHARACTERS) {
  for (const word of lesson.words) {
    assert.ok(words.includes(word.text), `missing spoken word ${word.text} (${lesson.char})`);
  }
}

const clips = allClips();
const ids = new Set(clips.map((c) => c.id));
for (const word of words) {
  assert.ok(ids.has(`word:${word}`), `missing clip id for ${word}`);
}

const missing: string[] = [];
for (const clip of clips) {
  const file = path.join("public/audio", clipFile(clip.id));
  if (!existsSync(file)) missing.push(file);
}
assert.equal(missing.length, 0, `missing audio files:\n${missing.join("\n")}`);

const practice = [
  "bed-meadow",
  ...PRACTICE_STINGS.map((id) => `sting-${id}`),
  ...Object.keys(HOST_LINES).map((id) => `host-${id}`),
];
for (const name of practice) {
  const file = path.join("public/audio/practice", `${name}.mp3`);
  assert.ok(existsSync(file), `missing practice audio ${file}`);
}

console.log(`ok ${clips.length} clips, ${words.length} spoken words, ${practice.length} practice files`);
