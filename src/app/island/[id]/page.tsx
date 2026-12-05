import { notFound } from "next/navigation";
import { IslandMap } from "@/components/island-map";
import { ISLANDS } from "@/data/islands";
import type { IslandId } from "@/data/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return ISLANDS.map((i) => ({ id: i.id }));
}

export default async function IslandPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const island = ISLANDS.find((i) => i.id === id);
  if (!island) notFound();
  return <IslandMap islandId={island.id as IslandId} />;
}
