import type { Metadata } from "next";
import { NatureCta } from "@/components/nature";

export const metadata: Metadata = { title: "找不到這一頁" };

export default function NotFound() {
  return (
    <div className="nature-card mx-auto max-w-md py-16 text-center">
      <p className="font-serif text-6xl text-ink">島</p>
      <p className="mt-4 font-bold text-ink/80">這條路還沒有開。</p>
      <div className="mt-6">
        <NatureCta href="/">回繁字貓島</NatureCta>
      </div>
    </div>
  );
}
