import Image from "next/image";

import { cn } from "@/lib/cn";

type MangaInkLayerProps = {
  src: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
};

export function MangaInkLayer({ src, alt = "", className, imageClassName }: MangaInkLayerProps) {
  return (
    <div className={cn("pointer-events-none absolute", className)} aria-hidden>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className={cn("object-contain", imageClassName)}
      />
    </div>
  );
}
