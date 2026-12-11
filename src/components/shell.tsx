"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLockup } from "./mascot";
import { PracticeSoundController, PracticeSpeaker } from "./practice-sound";
import { cn } from "cn";

const NAV = [
  { href: "/", label: "島上", match: (path: string) => path === "/" || path.startsWith("/island") || path.startsWith("/learn") },
  { href: "/play/daily", label: "每日", match: (path: string) => path.startsWith("/play/daily") },
  { href: "/play/match", label: "看圖", match: (path: string) => path.startsWith("/play/match") },
  { href: "/play/bingo", label: "連連", match: (path: string) => path.startsWith("/play/bingo") },
  { href: "/parent", label: "家長", match: (path: string) => path.startsWith("/parent") },
];

function NavLinks({ compact }: { compact?: boolean }) {
  const path = usePathname();
  return (
    <>
      {NAV.map((item) => {
        const active = item.match(path);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex min-h-11 flex-1 items-center justify-center rounded-full px-2 text-center text-sm font-extrabold whitespace-nowrap sm:flex-none sm:px-4",
              compact && "flex-col gap-0.5 py-1 text-xs",
              active ? "bg-sun text-ink shadow-[0_6px_16px_rgba(255,212,59,0.35)]" : "text-ink/70 hover:bg-mint/50 hover:text-ink",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="meadow flex min-h-dvh flex-col">
      <header className="flex items-center gap-3 px-4 py-3 md:px-8">
        <Link href="/" className="flex min-h-11 items-center">
          <BrandLockup compact />
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <PracticeSpeaker />
          <nav className="hidden rounded-full border-2 border-mint bg-white/90 p-1 shadow-[0_8px_24px_rgba(7,61,54,0.06)] md:flex">
            <NavLinks />
          </nav>
        </div>
      </header>
      <PracticeSoundController />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-[calc(6.25rem+env(safe-area-inset-bottom))] md:px-8 md:pb-8">
        {children}
      </main>
      <footer className="mx-auto flex w-full max-w-5xl flex-wrap gap-x-4 gap-y-2 px-4 pt-2 pb-[calc(5.75rem+env(safe-area-inset-bottom))] text-sm font-bold text-ink/70 md:px-8 md:py-6">
        <Link href="/about" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
          關於
        </Link>
        <Link href="/privacy" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
          私隱
        </Link>
        <Link href="/terms" className="min-h-11 inline-flex items-center underline-offset-4 hover:underline">
          條款
        </Link>
        <span className="min-h-11 inline-flex items-center">繁字貓島 · Little Island Cat</span>
      </footer>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-mint bg-white/95 p-1 pb-[max(0.35rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(7,61,54,0.06)] md:hidden"
        aria-label="主要頁面"
      >
        <div className="flex justify-between gap-1">
          <NavLinks compact />
        </div>
      </nav>
    </div>
  );
}
