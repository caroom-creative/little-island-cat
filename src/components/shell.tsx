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
      <header className="flex items-center gap-3 px-4 py-3 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Fox className="h-12 w-12" waving />
          <div>
            <p className="text-xl font-black tracking-tight text-teal-950">字島</p>
            <p className="text-xs text-teal-700">Zi Island · 書面語 · 粵語</p>
          </div>
        </Link>
        <nav className="ml-auto flex gap-1 overflow-x-auto rounded-full bg-white/70 p-1 shadow-sm">
          {NAV.map((item) => {
            const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap",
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
