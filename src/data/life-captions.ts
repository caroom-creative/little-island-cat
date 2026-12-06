import type { LifeKind } from "./types";

export function lifeCaption(char: string, kind: LifeKind, english: string) {
  switch (kind) {
    case "outdoor":
      return {
        caption: `小島貓走到外頭，旁邊是「${char}」的圖。`,
        captionEn: `Island Cat is outside next to the picture of ${english}.`,
      };
    case "home":
      return {
        caption: `小島貓在屋子裡，看著「${char}」。`,
        captionEn: `Island Cat is in the house, looking at ${english}.`,
      };
    case "play":
      return {
        caption: `小島貓揮手，和「${char}」一起玩。`,
        captionEn: `Island Cat waves and plays with ${english}.`,
      };
    case "nature":
      return {
        caption: `小島貓站在草地上，看著「${char}」。`,
        captionEn: `Island Cat stands on the grass looking at ${english}.`,
      };
    case "peek":
      return {
        caption: `小島貓從門後探出來，看「${char}」。`,
        captionEn: `Island Cat peeks from the door to see ${english}.`,
      };
    case "hold":
      return {
        caption: `小島貓走近「${char}」的圖。`,
        captionEn: `Island Cat comes close to the picture of ${english}.`,
      };
  }
}

export function morphCaption(char: string, rung: 0 | 1 | 2, hint: string, hintEn: string) {
  if (rung === 0) return { caption: hint, captionEn: hintEn };
  if (rung === 1) {
    return {
      caption: `古人把這幅圖寫成較簡單的記號，慢慢變成古文字。`,
      captionEn: `Ancient writers turned the picture into a simpler mark.`,
    };
  }
  return {
    caption: `現在寫的「${char}」，就是我們今天要認的字。`,
    captionEn: `The modern character ${char} is the one we read today.`,
  };
}
