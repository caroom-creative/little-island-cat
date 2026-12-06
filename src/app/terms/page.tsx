import type { Metadata } from "next";
import { BackLink } from "@/components/nature";

export const metadata: Metadata = { title: "條款" };

export default function TermsPage() {
  return (
    <article className="nature-card mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-extrabold text-ink">使用條款</h1>
      <p className="mt-2 font-heading font-bold text-mute">Terms</p>
      <div className="mt-4 space-y-3 text-ink/90">
        <p>本網站供家庭免費使用，作兒童識字學習。請由家長陪同較年幼的小孩。</p>
        <p>課程句子為原創。粵拼來自 rime-cantonese（CC BY 4.0）。筆畫外形資料受 Arphic Public License 約束。</p>
        <p>This site is free for families. Progress is stored only on the device you are using.</p>
        <p>網站按現狀提供。我們會盡力修正錯誤，但不保證每一課、每一筆順或每一句朗讀都合乎每一位老師的教法。</p>
      </div>
      <div className="mt-6">
        <BackLink href="/">回島上</BackLink>
      </div>
    </article>
  );
}
