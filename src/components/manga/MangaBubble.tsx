import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type MangaBubbleProps = {
  children: ReactNode;
  className?: string;
};

export function MangaBubble({ children, className }: MangaBubbleProps) {
  return (
    <div
      className={cn(
        "relative z-20 flex aspect-square items-center justify-center rounded-full border border-black bg-white/90 p-8 text-center text-sm leading-relaxed shadow-[0_0_0_1px_rgba(0,0,0,0.05)] backdrop-blur-[1px]",
        "before:pointer-events-none before:absolute before:inset-[3px] before:rounded-full before:border before:border-black/20",
        className,
      )}
    >
      {children}
    </div>
  );
}
