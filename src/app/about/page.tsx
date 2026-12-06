import type { Metadata } from "next";
import { BackLink } from "@/components/nature";

export const metadata: Metadata = { title: "關於" };

export default function AboutPage() {
  return (
    <article className="nature-card mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-extrabold text-ink">關於繁字貓島</h1>
      <p className="mt-2 font-heading font-bold text-mute">About Little Island Cat</p>
      <div className="mt-4 space-y-3 text-ink/90">
        <p>繁字貓島是給海外、會講粵語的小孩學繁體書面語的小島。小島貓帶路，先看象形卡通，再認字、寫字。</p>
        <p>
          Little Island Cat is a literacy game for heritage Cantonese-speaking children learning Traditional Chinese written language (書面語).
        </p>
        <p>沒有普通話，沒有簡體。朗讀是預錄粵語。進度只存在這部裝置，沒有帳號。</p>
        <p>Forty pictograph characters across four islands: sky and land, the body, animals, and things we use.</p>
      </div>
      <div className="mt-6">
        <BackLink href="/">回島上</BackLink>
      </div>
    </article>
  );
}
