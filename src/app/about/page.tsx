import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "關於" };

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl rounded-[2rem] bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-black text-teal-950">關於繁字貓島</h1>
      <p className="mt-2 text-teal-700">About Little Island Cat</p>
      <div className="mt-4 space-y-3 text-teal-900">
        <p>
          繁字貓島是給海外、會講粵語的小孩學繁體書面語的小島。小島貓帶路，先看象形卡通，再認字、寫字。
        </p>
        <p>
          Little Island Cat is a literacy game for heritage Cantonese-speaking children learning Traditional Chinese written language (書面語).
        </p>
        <p>沒有普通話，沒有簡體。朗讀是預錄粵語。進度只存在這部裝置，沒有帳號。</p>
        <p>Forty pictograph characters across four islands: sky and land, the body, animals, and things we use.</p>
      </div>
      <Link href="/" className="mt-6 inline-flex h-11 items-center font-bold text-teal-800">
        ← 回島上
      </Link>
    </article>
  );
}
