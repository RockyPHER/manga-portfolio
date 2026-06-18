import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { MangaFrameVariant } from "@/lib/mangaFrames";

import { MangaFrame } from "./MangaFrame";

type MangaPanelProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  frame?: MangaFrameVariant;
  clipped?: boolean;
};

const clipClasses: Record<MangaFrameVariant, string> = {
  default: "[clip-path:polygon(0.3%_0.7%,99.4%_0.2%,99.8%_99.1%,0.2%_99.6%)]",
  softIrregular: "[clip-path:polygon(0.5%_0.8%,99.3%_0.7%,99.1%_99.2%,0.7%_98.9%)]",
  tiltedLeft: "[clip-path:polygon(0.6%_1.2%,99.1%_0.1%,98.6%_99.4%,1%_98.7%)]",
  tiltedRight: "[clip-path:polygon(0.2%_0.4%,98.9%_1.3%,99.7%_98.6%,0.8%_99.4%)]",
  wideLandscape: "[clip-path:polygon(0.1%_2%,99.7%_0.4%,99.3%_98.4%,0.5%_99.2%)]",
  verticalSide: "[clip-path:polygon(1.2%_0.3%,98.4%_1%,99.3%_99.4%,0.4%_98.8%)]",
  card: "[clip-path:polygon(0.8%_0.6%,99.1%_0.9%,98.9%_99.3%,0.5%_98.8%)]",
};

export function MangaPanel({
  children,
  className,
  innerClassName,
  frame = "default",
  clipped = true,
}: MangaPanelProps) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-white/92 text-black shadow-[0_20px_40px_rgba(0,0,0,0.06)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(180deg,rgba(255,255,255,0.28),transparent_28%,rgba(0,0,0,0.03)_100%)] before:opacity-90",
        clipped && clipClasses[frame],
        className,
      )}
    >
      <div className={cn("relative z-10", innerClassName)}>{children}</div>
      <MangaFrame variant={frame} />
    </section>
  );
}
