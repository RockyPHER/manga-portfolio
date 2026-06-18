import { cn } from "@/lib/cn";
import { mangaFramePaths, type MangaFrameVariant } from "@/lib/mangaFrames";

type MangaFrameProps = {
  variant?: MangaFrameVariant;
  className?: string;
};

export function MangaFrame({ variant = "default", className }: MangaFrameProps) {
  const [mainPath, ghostPath] = mangaFramePaths[variant];

  return (
    <svg
      className={cn(
        "pointer-events-none absolute inset-0 z-20 h-full w-full text-black",
        className,
      )}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d={mainPath}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.42"
        vectorEffect="non-scaling-stroke"
      />

      <path
        d={ghostPath}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.18"
        opacity="0.45"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
