import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function GavelMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M1 21h12v2H1v-2zM5.245 8.07l2.83-2.827 14.14 14.142-2.828 2.828L5.245 8.07zM12.317 1l5.657 5.656-2.83 2.828-5.654-5.656L12.317 1zM3.83 9.485l5.656 5.656-2.828 2.828-5.657-5.656L3.83 9.485z" />
    </svg>
  );
}

export function GoldFlourish({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 160 24"
      className={cn(flip && "-scale-x-100", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 12 C14 12 18 4 28 4 C36 4 38 12 48 12 H132"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M4 12 C14 12 18 20 28 20 C36 20 38 12 48 12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path d="M132 12 L140 6 L148 12 L140 18 Z" fill="currentColor" />
      <circle cx="48" cy="12" r="1.7" fill="currentColor" />
      <path d="M64 12h36" stroke="currentColor" strokeWidth="0.6" opacity="0.7" />
    </svg>
  );
}

export function BrandLockup({ compact = false, onDark = false }: { compact?: boolean; onDark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <GavelMark className="size-8 shrink-0 sm:size-9" />
      <span className="flex min-w-0 flex-col">
        <span className="flex items-center gap-2">
          <span
            className={cn(
              "display text-[0.95rem] font-semibold leading-none tracking-[0.14em] sm:text-base",
              onDark ? "text-bg" : "text-fg",
            )}
          >
            {compact ? "DIETZMANN" : "DEBORAH DIETZMANN"}
          </span>
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
          For Judge · Court 12
        </span>
      </span>
    </span>
  );
}

export function OrnamentHeading({
  children,
  className,
  light = false,
}: {
  children: ReactNode;
  className?: string;
  light?: boolean;
}) {
  const color = light ? "text-gold" : "text-gold";
  return (
    <div className={cn("flex items-center justify-center gap-3 sm:gap-5", className)}>
      <GoldFlourish className={cn("h-4 w-16 shrink-0 sm:h-5 sm:w-28", color)} />
      <div className="min-w-0">{children}</div>
      <GoldFlourish flip className={cn("h-4 w-16 shrink-0 sm:h-5 sm:w-28", color)} />
    </div>
  );
}

export function SectionKicker({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex flex-col items-start gap-3">
      <p
        className={cn(
          "flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em]",
          light ? "text-gold" : "text-gold",
        )}
      >
        <GavelMark className="size-4" />
        {children}
      </p>
      <GoldFlourish className="h-2.5 w-20 text-gold" />
    </div>
  );
}
