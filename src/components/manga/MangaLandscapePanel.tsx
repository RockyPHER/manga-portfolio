import type { ReactNode } from "react";

import Image from "next/image";

import { cn } from "@/lib/cn";
import type { MangaFrameVariant } from "@/lib/mangaFrames";

import { MangaPanel } from "./MangaPanel";

type MangaLandscapePanelProps = {
  src: string;
  alt: string;
  children?: ReactNode;
  className?: string;
  imageClassName?: string;
  frame?: MangaFrameVariant;
};

export function MangaLandscapePanel({
  src,
  alt,
  children,
  className,
  imageClassName,
  frame = "wideLandscape",
}: MangaLandscapePanelProps) {
  return (
    <MangaPanel
      frame={frame}
      className={cn("min-h-[320px] md:min-h-[420px]", className)}
      innerClassName="h-full"
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className={cn("object-cover", imageClassName)}
        priority={false}
      />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(255,255,255,0.16),transparent_45%,rgba(0,0,0,0.14)_100%)]" />

      {children && <div className="relative z-10 h-full">{children}</div>}
    </MangaPanel>
  );
}
