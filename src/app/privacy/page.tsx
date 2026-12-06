import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "私隱" };

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-2xl rounded-[2rem] bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-black text-teal-950">私隱聲明</h1>
      <p className="mt-2 text-teal-700">Privacy</p>
      <div className="mt-4 space-y-3 text-teal-900">
        <p>繁字貓島沒有帳號，不收集姓名、電郵或電話。</p>
        <p>學習進度（星星、已學會的字、連續天數）只存在你這部裝置的瀏覽器 localStorage。我們沒有雲端資料庫。</p>
        <p>本站為兒童教育用途，沒有廣告追蹤、沒有第三方登入。</p>
        <p>The game stores progress only in this browser. There is no account and no advertising trackers.</p>
        <p>清瀏覽器資料、換裝置或按家長頁「清除本機進度」，進度就會消失，無法復原。</p>
      </div>
      <Link href="/" className="mt-6 inline-flex h-11 items-center font-bold text-teal-800">
        ← 回島上
      </Link>
    </article>
  );
}
