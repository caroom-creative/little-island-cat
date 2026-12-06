import type { Metadata } from "next";
import { ParentGate } from "@/components/parent-gate";

export const metadata: Metadata = { title: "給家長" };

export default function ParentPage() {
  return <ParentGate />;
}
