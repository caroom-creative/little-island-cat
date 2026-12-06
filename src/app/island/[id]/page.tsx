import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IslandMap } from "@/components/island-map";
import { ISLANDS } from "@/data/islands";
import type { IslandId } from "@/data/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return ISLANDS.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const island = ISLANDS.find((i) => i.id === id);
  if (!island) return { title: "找不到這一頁" };
  return { title: island.title };
}

export default async function IslandPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const island = ISLANDS.find((i) => i.id === id);
  if (!island) notFound();
  return <IslandMap islandId={island.id as IslandId} />;
}
