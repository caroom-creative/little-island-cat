import { Star } from "lucide-react";

export function StarsRow({ n, of = 3 }: { n: number; of?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} of ${of} stars`}>
      {Array.from({ length: of }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${i < n ? "fill-amber-400 text-amber-400" : "text-teal-200"}`}
        />
      ))}
    </span>
  );
}
