"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup } from "./mascot";
import { cn } from "cn";

const NAV = [
  { href: "/", label: "島上", match: (path: string) => path === "/" || path.startsWith("/island") || path.startsWith("/learn") },
  { href: "/play/daily", label: "每日", match: (path: string) => path.startsWith("/play/daily") },
  { href: "/play/match", label: "看圖", match: (path: string) => path.startsWith("/play/match") },
  { href: "/play/bingo", label: "連連", match: (path: string) => path.startsWith("/play/bingo") },
  { href: "/parent", label: "家長", match: (path: string) => path.startsWith("/parent") },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-yellow-100 via-sky-100 to-pink-100">
      <header className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center md:px-8">
        <Link href="/" className="flex min-h-11 items-center">
          <BrandLockup compact />
        </Link>
        <nav className="flex w-full justify-between gap-1 rounded-full border-4 border-[#2A1F14] bg-white p-1 shadow-[4px_4px_0_#2A1F14] sm:ml-auto sm:w-auto sm:justify-start">
          {NAV.map((item) => {
            const active = item.match(path);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex min-h-11 flex-1 items-center justify-center rounded-full px-2 text-center text-sm font-black whitespace-nowrap sm:flex-none sm:px-3",
                  active ? "bg-[#2EC4B6] text-[#2A1F14]" : "text-[#2A1F14] hover:bg-yellow-100",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-8 md:px-8">{children}</main>
      <footer className="mx-auto flex w-full max-w-5xl flex-wrap gap-x-4 gap-y-2 px-4 py-6 text-sm font-bold text-teal-900 md:px-8">
        <Link href="/about" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
          關於
        </Link>
        <Link href="/privacy" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
          私隱
        </Link>
        <Link href="/terms" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
          條款
        </Link>
        <span className="min-h-11 inline-flex items-center text-teal-700">繁字貓島 · Little Island Cat</span>
      </footer>
    </div>
  );
}
