import type { Metadata } from "next";
import { BackLink } from "@/components/nature";

export const metadata: Metadata = { title: "私隱" };

export default function PrivacyPage() {
  return (
    <article className="nature-card mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-extrabold text-ink">私隱聲明</h1>
      <p className="mt-2 font-heading font-bold text-mute">Privacy</p>
      <div className="mt-4 space-y-3 text-ink/90">
        <p>繁字貓島沒有帳號，不收集姓名、電郵或電話。</p>
        <p>學習進度（星星、已學會的字、連續天數）只存在你這部裝置的瀏覽器 localStorage。我們沒有雲端資料庫。</p>
        <p>本站為兒童教育用途，沒有廣告追蹤、沒有第三方登入。</p>
        <p>The game stores progress only in this browser. There is no account and no advertising trackers.</p>
        <p>清瀏覽器資料、換裝置或按家長頁「清除本機進度」，進度就會消失，無法復原。</p>
      </div>
      <div className="mt-6">
        <BackLink href="/">回島上</BackLink>
      </div>
    </article>
  );
}
