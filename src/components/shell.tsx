"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fox } from "./fox";
import { cn } from "cn";

const NAV = [
  { href: "/", label: "島上" },
  { href: "/play/daily", label: "每日" },
  { href: "/play/match", label: "看圖" },
  { href: "/play/bingo", label: "連連" },
  { href: "/parent", label: "家長" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-teal-100 via-emerald-50 to-amber-50">
      <header className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Fox className="h-12 w-12" waving />
          <div>
            <p className="text-xl font-black tracking-tight text-teal-950">字島</p>
            <p className="hidden text-xs text-teal-700 sm:block">Zi Island · 書面語 · 粵語</p>
          </div>
        </Link>
        <nav className="flex w-full justify-between gap-1 rounded-full bg-white/70 p-1 shadow-sm sm:ml-auto sm:w-auto sm:justify-start">
          {NAV.map((item) => {
            const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex-1 rounded-full px-2 py-2 text-center text-sm font-semibold whitespace-nowrap sm:flex-none sm:px-3",
                  active ? "bg-teal-700 text-white" : "text-teal-900 hover:bg-teal-50",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-8 md:px-8">{children}</main>
    </div>
  );
}
