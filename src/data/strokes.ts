import type { CharacterLesson } from "./types";
import { CHARACTERS } from "./characters";
import ri from "./strokes/65e5.json";
import jyut from "./strokes/6708.json";
import saan from "./strokes/5c71.json";
import seoi from "./strokes/6c34.json";
import fo from "./strokes/706b.json";
import muk from "./strokes/6728.json";
import tin from "./strokes/7530.json";
import jyu from "./strokes/96e8.json";
import sek from "./strokes/77f3.json";
import cyun from "./strokes/5ddd.json";
import jan from "./strokes/4eba.json";
import hau from "./strokes/53e3.json";
import mukEye from "./strokes/76ee.json";
import sau from "./strokes/624b.json";
import ji from "./strokes/8033.json";
import sam from "./strokes/5fc3.json";
import zuk from "./strokes/8db3.json";
import ngaa from "./strokes/7259.json";
import mou from "./strokes/6bdb.json";
import sauHead from "./strokes/9996.json";
import jyuFish from "./strokes/9b5a.json";
import niu from "./strokes/9ce5.json";
import maa from "./strokes/99ac.json";
import joeng from "./strokes/7f8a.json";
import ngau from "./strokes/725b.json";
import cung from "./strokes/87f2.json";
import gwai from "./strokes/9f9c.json";
import luk from "./strokes/9e7f.json";
import hyun from "./strokes/72ac.json";
import zoeng from "./strokes/8c61.json";
import mun from "./strokes/9580.json";
import zau from "./strokes/821f.json";
import ce from "./strokes/8eca.json";
import dou from "./strokes/5200.json";
import gung from "./strokes/5f13.json";
import zeng from "./strokes/4e95.json";
import wo from "./strokes/79be.json";
import bui from "./strokes/8c9d.json";
import jiClothes from "./strokes/8863.json";
import zukBamboo from "./strokes/7af9.json";

export type StrokeData = {
  strokes: string[];
  medians: number[][][];
};

/** Reorder MMAH stroke/median arrays to Hong Kong primary-school order. */
function hkOrder(data: StrokeData, order: number[]): StrokeData {
  return {
    strokes: order.map((i) => data.strokes[i]),
    medians: order.map((i) => data.medians[i]),
  };
}

const BY_CHAR: Record<string, StrokeData> = {
  日: ri,
  月: jyut,
  山: saan,
  水: seoi,
  火: fo,
  木: muk,
  田: tin,
  雨: jyu,
  石: sek,
  川: cyun,
  人: jan,
  口: hau,
  目: mukEye,
  手: sau,
  耳: ji,
  心: sam,
  足: zuk,
  牙: ngaa,
  毛: mou,
  首: sauHead,
  魚: jyuFish,
  鳥: niu,
  馬: maa,
  羊: joeng,
  牛: ngau,
  蟲: cung,
  龜: gwai,
  鹿: luk,
  犬: hyun,
  象: zoeng,
  門: mun,
  // 長橫貫穿整字，香港／傳統寫法放最後（MMAH 原把下點放在長橫之後）。
  舟: hkOrder(zau, [0, 1, 2, 3, 5, 4]),
  車: ce,
  刀: dou,
  弓: gung,
  井: zeng,
  禾: wo,
  貝: bui,
  衣: jiClothes,
  竹: zukBamboo,
};

/**
 * Writing quizzes follow Hong Kong primary-school stroke order.
 * 火、心、門、馬、鳥、魚、象的 MMAH 次序已是港課常見寫法（門左豎起筆）。
 * 龜、蟲維持 18 筆外形，沒有重畫成部分課本的 16 筆字形。
 */
export function getStrokeData(char: string): StrokeData {
  const data = BY_CHAR[char];
  if (!data) {
    throw new Error(`No vendored stroke data for ${char}`);
  }
  return data;
}

export function assertCurriculumStrokes(lessons: CharacterLesson[] = CHARACTERS) {
  for (const lesson of lessons) {
    const data = getStrokeData(lesson.char);
    if (data.strokes.length !== lesson.strokeCount) {
      throw new Error(
        `${lesson.char} strokeCount ${lesson.strokeCount} != ${data.strokes.length}`,
      );
    }
  }
  const boat = getStrokeData("舟");
  const last = boat.medians[boat.medians.length - 1];
  const xs = last.map((p) => p[0]);
  if (Math.max(...xs) - Math.min(...xs) < 700) {
    throw new Error("舟 last stroke should be the character-spanning horizontal");
  }
}

assertCurriculumStrokes();
