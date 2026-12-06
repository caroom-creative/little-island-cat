import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function NatureCard({
  className,
  href,
  onClick,
  children,
}: {
  className?: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const cls = cn("nature-card block bg-white", className);
  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={cn(cls, "transition duration-200 hover:scale-[1.01] active:scale-[0.98]")}
      >
        {children}
      </Link>
    );
  }
  return <div className={cls}>{children}</div>;
}

export function NatureCta({
  href,
  className,
  children,
  onClick,
  type = "button",
  disabled,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const cls = cn("nature-cta", className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export function NatureQuiet({
  href,
  className,
  children,
  onClick,
  disabled,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  const cls = cn("nature-cta-quiet", className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

export function PageHeader({
  title,
  english,
  kicker,
}: {
  title: string;
  english?: string;
  kicker?: string;
}) {
  return (
    <header className="flex flex-col gap-1">
      {kicker ? <p className="text-sm font-bold text-ink/70">{kicker}</p> : null}
      <h1 className="text-3xl font-extrabold tracking-tight text-ink md:text-4xl">{title}</h1>
      {english ? <p className="font-heading text-base font-bold text-mute">{english}</p> : null}
    </header>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center text-sm font-bold text-ink/70 hover:text-ink">
      ← {children}
    </Link>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex min-h-8 items-center rounded-full bg-white/80 px-3 py-1 text-sm font-bold text-ink", className)}>
      {children}
    </span>
  );
}

export function LeafBar({ value, max }: { value: number; max: number }) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/70" aria-hidden>
      <div className="h-full rounded-full bg-leaf transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Celebrate({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[1.75rem] bg-linear-to-br from-lemon to-mint p-5 text-center">
      {children}
    </div>
  );
}
