export type IslandId = "sky" | "body" | "animals" | "things";

export type LifeKind =
  | "peek"
  | "hold"
  | "outdoor"
  | "home"
  | "play"
  | "nature";

export type LifeBeat = {
  kind: LifeKind;
  caption: string;
  captionEn: string;
};

export type Word = {
  text: string;
  jyutping: string;
  english: string;
};

export type CharacterLesson = {
  id: string;
  char: string;
  jyutping: string;
  english: string;
  island: IslandId;
  hint: string;
  hintEn: string;
  strokeCount: number;
  words: Word[];
  sentence: string;
  sentenceEn: string;
  life: LifeBeat[];
};

export type Island = {
  id: IslandId;
  title: string;
  titleEn: string;
  emoji: string;
  color: string;
};
