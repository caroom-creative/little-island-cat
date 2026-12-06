import type { Metadata } from "next";
import { DailyThree } from "@/components/games/daily-three";

export const metadata: Metadata = { title: "每日三字" };

export default function DailyPage() {
  return <DailyThree />;
}
