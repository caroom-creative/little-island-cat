import type { Metadata } from "next";
import { PictographMatch } from "@/components/games/pictograph-match";

export const metadata: Metadata = { title: "看圖識字" };

export default function MatchPage() {
  return <PictographMatch />;
}
