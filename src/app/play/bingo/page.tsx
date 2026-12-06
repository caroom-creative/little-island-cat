import type { Metadata } from "next";
import { BingoBoard } from "@/components/games/bingo";

export const metadata: Metadata = { title: "字字雙連" };

export default function BingoPage() {
  return <BingoBoard />;
}
