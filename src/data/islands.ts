import type { Island, IslandId } from "./types";

export const ISLANDS: Island[] = [
  { id: "sky", title: "天地", titleEn: "Sky and land", emoji: "☀", color: "from-sky to-lemon" },
  { id: "body", title: "身體", titleEn: "The body", emoji: "◎", color: "from-peach to-lemon" },
  { id: "animals", title: "動物", titleEn: "Animals", emoji: "✿", color: "from-mint to-sky" },
  { id: "things", title: "器物", titleEn: "Things we use", emoji: "◇", color: "from-lilac to-peach" },
];

export const ISLAND_ORDER: IslandId[] = ["sky", "body", "animals", "things"];
