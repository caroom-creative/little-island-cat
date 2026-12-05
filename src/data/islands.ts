import type { Island, IslandId } from "./types";

export const ISLANDS: Island[] = [
  { id: "sky", title: "天地", titleEn: "Sky and land", emoji: "🌅", color: "from-sky-300 to-amber-200" },
  { id: "body", title: "身體", titleEn: "The body", emoji: "🙂", color: "from-rose-200 to-orange-200" },
  { id: "animals", title: "動物", titleEn: "Animals", emoji: "🐾", color: "from-lime-200 to-emerald-200" },
  { id: "things", title: "器物", titleEn: "Things we use", emoji: "🎋", color: "from-violet-200 to-fuchsia-200" },
];

export const ISLAND_ORDER: IslandId[] = ["sky", "body", "animals", "things"];
