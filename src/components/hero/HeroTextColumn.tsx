import { heroLayout } from "./hero.layout";

const manifestoLines = ["EU TRANSFORMO", "PENSAMENTO", "EM ESTRUTURA"] as const;

const keywordLines = ["Software. Writing.", "Psychology. Structure. Art."] as const;

export function HeroManifesto() {
  return (
    <div
      className="absolute text-white uppercase"
      style={{
        left: heroLayout.manifesto.left,
        top: heroLayout.manifesto.top,
        zIndex: heroLayout.manifesto.zIndex,
      }}
    >
      <div className="flex flex-col items-start" style={{ gap: heroLayout.manifesto.gap }}>
        {manifestoLines.map((line) => (
          <div
            key={line}
            className="bg-[linear-gradient(180deg,#141414,#050505)] font-mono leading-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
            style={{
              fontSize: heroLayout.manifesto.fontSize,
              letterSpacing: heroLayout.manifesto.letterSpacing,
              paddingInline: heroLayout.manifesto.paddingX,
              paddingBlock: heroLayout.manifesto.paddingY,
            }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroKeywords() {
  return (
    <div
      className="absolute w-fit border-black font-mono uppercase"
      style={{
        left: heroLayout.keywords.left,
        top: heroLayout.keywords.top,
        zIndex: heroLayout.keywords.zIndex,
        borderLeftWidth: heroLayout.keywords.borderWidth,
        paddingLeft: heroLayout.keywords.paddingLeft,
        fontSize: heroLayout.keywords.fontSize,
        lineHeight: heroLayout.keywords.lineHeight,
        letterSpacing: heroLayout.keywords.letterSpacing,
      }}
    >
      <p>{keywordLines[0]}</p>
      <p
        style={{
          marginTop: heroLayout.keywords.secondLineMarginTop,
          paddingBottom: heroLayout.keywords.underlinePaddingBottom,
          borderBottomWidth: heroLayout.keywords.borderWidth,
        }}
        className="border-black"
      >
        {keywordLines[1]}
      </p>
    </div>
  );
}

export function HeroScrollIndicator() {
  return (
    <div
      className="absolute"
      style={{
        left: heroLayout.scroll.left,
        top: heroLayout.scroll.top,
        zIndex: heroLayout.scroll.zIndex,
        paddingLeft: heroLayout.scroll.paddingLeft,
      }}
    >
      <p style={{ fontSize: heroLayout.scroll.fontSize, lineHeight: 1 }}>Scroll</p>

      <div
        className="absolute left-0"
        style={{ top: heroLayout.scroll.arrowTop }}
      >
        <svg
          aria-hidden="true"
          viewBox="-7 0 14 44"
          style={{
            width: heroLayout.scroll.arrowWidth,
            height: heroLayout.scroll.arrowHeight,
          }}
        >
          <path
            d="M0 1.5 V33 M0 33 L-5.5 27.5 M0 33 L5.5 27.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function HeroTextColumn() {
  return (
    <>
      <HeroManifesto />
      <HeroKeywords />
      <HeroScrollIndicator />
    </>
  );
}
