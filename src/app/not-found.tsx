import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "找不到這一頁" };

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="font-serif text-6xl text-teal-950">島</p>
      <p className="mt-4 text-teal-800">這條路還沒有開。</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-teal-700 px-5 font-semibold text-white">
        回繁字貓島
      </Link>
    </div>
  );
}
