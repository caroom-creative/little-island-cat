import { Star } from "lucide-react";

export function StarsRow({ n, of = 3 }: { n: number; of?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n}／${of} 星`}>
      {Array.from({ length: of }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < n ? "fill-sun text-sun" : "text-mint"}`}
        />
      ))}
    </span>
  );
}
