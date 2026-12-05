"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup } from "./mascot";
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
    <div className="flex min-h-dvh flex-col bg-linear-to-b from-yellow-100 via-sky-100 to-pink-100">
      <header className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center md:px-8">
        <Link href="/" className="flex items-center">
          <BrandLockup compact />
        </Link>
        <nav className="flex w-full justify-between gap-1 rounded-full border-4 border-[#2A1F14] bg-white p-1 shadow-[4px_4px_0_#2A1F14] sm:ml-auto sm:w-auto sm:justify-start">
          {NAV.map((item) => {
            const active = item.href === "/" ? path === "/" : path.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex-1 rounded-full px-2 py-2 text-center text-sm font-black whitespace-nowrap sm:flex-none sm:px-3",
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
    </div>
  );
}
