import type { Word } from "./types";

/** Two-character words whose both halves are in the 40-character set. */
export const GLOSSARY: Word[] = [
  { text: "日月", jyutping: "jat6 jyut6", english: "sun and moon" },
  { text: "山水", jyutping: "saan1 seoi2", english: "mountains and water" },
  { text: "雨水", jyutping: "jyu5 seoi2", english: "rainwater" },
  { text: "水田", jyutping: "seoi2 tin4", english: "paddy field" },
  { text: "山川", jyutping: "saan1 cyun1", english: "mountains and rivers" },
  { text: "人口", jyutping: "jan4 hau2", english: "people" },
  { text: "門口", jyutping: "mun4 hau2", english: "doorway" },
  { text: "手足", jyutping: "sau2 zuk1", english: "hands and feet" },
  { text: "耳目", jyutping: "ji5 muk6", english: "ears and eyes" },
  { text: "木馬", jyutping: "muk6 maa5", english: "wooden horse" },
  { text: "火車", jyutping: "fo2 ce1", english: "train" },
  { text: "羊毛", jyutping: "joeng4 mou4", english: "wool" },
  { text: "水牛", jyutping: "seoi2 ngau4", english: "water buffalo" },
  { text: "犬牙", jyutping: "hyun2 ngaa4", english: "canine tooth" },
  { text: "舟車", jyutping: "zau1 ce1", english: "boats and carts" },
  { text: "刀口", jyutping: "dou1 hau2", english: "blade" },
  { text: "水井", jyutping: "seoi2 zeng2", english: "water well" },
  { text: "毛衣", jyutping: "mou4 ji1", english: "sweater" },
  { text: "竹木", jyutping: "zuk1 muk6", english: "bamboo and wood" },
  { text: "木石", jyutping: "muk6 sek6", english: "wood and stone" },
  { text: "火石", jyutping: "fo2 sek6", english: "flint" },
  { text: "木門", jyutping: "muk6 mun4", english: "wooden door" },
  { text: "禾田", jyutping: "wo4 tin4", english: "grain field" },
  { text: "馬牛", jyutping: "maa5 ngau4", english: "horses and oxen" },
];

const BY_TEXT = new Map(GLOSSARY.map((w) => [w.text, w]));

export function lookupWord(text: string): Word | undefined {
  return BY_TEXT.get(text);
}

export function withGlossary(words: Word[]): Word[] {
  return words.map((w) => lookupWord(w.text) ?? w);
}
