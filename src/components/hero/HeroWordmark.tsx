import type { HeroWordmarkTone } from "./hero.types";
import { heroLayout } from "./hero.layout";

type HeroWordmarkProps = {
  tone: HeroWordmarkTone;
  className?: string;
};

export function HeroWordmark({
  tone,
  className = "",
}: HeroWordmarkProps) {
  const toneClasses = tone === "front" ? "text-[rgba(255,255,255,0.92)]" : "text-black";

  return (
    <h1
      className={`max-w-[7.15ch] ${toneClasses} ${className}`.trim()}
      style={{
        fontFamily: "var(--font-cormorant), var(--font-display)",
        fontWeight: 400,
        fontSize: heroLayout.wordmark.fontSize,
        lineHeight: heroLayout.wordmark.lineHeight,
        letterSpacing: heroLayout.wordmark.letterSpacing,
        textShadow:
          tone === "front"
            ? `0 0 ${heroLayout.wordmark.frontGlowBlur} rgba(255,255,255,0.24)`
            : undefined,
      }}
    >
      <span className="block">Davidson</span>
      <span className="block">
        <span className="relative inline-block">
          A
          <svg
            className="pointer-events-none absolute overflow-visible"
            viewBox="0 0 100 12"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{
              top: "0.49em",
              left: "0.042em",
              width: "0.93em",
              height: "0.1em",
              transform: "rotate(-8deg)",
            }}
          >
            <path
              d="M2 8.2 C17 7.1, 34 5.7, 51 4.9 C66 4.1, 82 4.1, 98 2.2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        maro
      </span>
    </h1>
  );
}
