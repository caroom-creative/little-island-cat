"use client";

import { CHARACTERS } from "@/data/characters";
import { ISLANDS } from "@/data/islands";
import type { IslandId } from "@/data/types";
import { useProgress } from "@/lib/use-progress";
import { Pictograph } from "./pictograph/glyphs";
import { StarsRow } from "./stars-row";
import { islandStars, isLessonComplete } from "@/lib/progress";
import { BackLink, LeafBar, NatureCard, PageHeader } from "./nature";

export function IslandMap({ islandId }: { islandId: IslandId }) {
  const island = ISLANDS.find((i) => i.id === islandId);
  const { state, hydrated } = useProgress();
  const chars = CHARACTERS.filter((c) => c.island === islandId);
  if (!island) return null;
  const stats = hydrated && state ? islandStars(state, islandId) : { earned: 0, total: 30 };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <BackLink href="/">回繁字貓島</BackLink>
        <PageHeader kicker="你在這座島上 · You are on this island" title={island.title} english={island.titleEn} />
        <div className="mt-3 max-w-sm">
          <LeafBar value={stats.earned} max={stats.total} />
          <p className="mt-1 text-sm font-bold text-ink/70">{hydrated ? `${stats.earned}／${stats.total} 星` : "—／30 星"}</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-5">
        {chars.map((c) => {
          const done = hydrated && state ? isLessonComplete(state, c.id) : false;
          return (
            <NatureCard key={c.id} href={`/learn/${c.id}`} className="p-3">
              <Pictograph char={c.char} />
              <div className="mt-2 flex items-center justify-between">
                <span className="font-serif text-3xl text-ink">{c.char}</span>
                <StarsRow n={hydrated ? (state?.stars[c.id] ?? 0) : 0} />
              </div>
              <p className="font-heading font-mono text-sm text-mute">{c.jyutping}</p>
              <p className="text-xs text-mute">{c.english}</p>
              <p className="mt-1 text-xs font-bold text-ink/70">{done ? "已學會" : "開始"}</p>
            </NatureCard>
          );
        })}
      </div>
    </div>
  );
}
