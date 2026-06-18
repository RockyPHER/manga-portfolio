import { cn } from "@/lib/cn";

type MangaSectionLabelProps = {
  chapter: string;
  title: string;
  className?: string;
};

export function MangaSectionLabel({ chapter, title, className }: MangaSectionLabelProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <p className="font-mono text-[0.68rem] font-semibold tracking-[0.22em] text-black/70 uppercase">
        {chapter} — Capítulo
      </p>
      <h2 className="font-display text-5xl leading-[0.92] tracking-[-0.07em] md:text-6xl lg:text-7xl">
        {title}
      </h2>
    </div>
  );
}
