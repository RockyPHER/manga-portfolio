import { heroLayout } from "./hero.layout";

const navItems = [
  { href: "#projects", label: "Projects" },
  { href: "#method", label: "Method" },
  { href: "#notes", label: "Notes" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export function HeroHeader() {
  return (
    <header className="absolute inset-0" style={{ zIndex: heroLayout.header.zIndex }}>
      <div
        className="absolute leading-none"
        style={{
          left: heroLayout.header.left,
          top: heroLayout.header.top,
          fontFamily: "var(--font-cormorant), var(--font-display)",
          fontWeight: 500,
          fontSize: heroLayout.header.brandFontSize,
          letterSpacing: heroLayout.header.brandLetterSpacing,
        }}
      >
        Davidson Amaro
      </div>

      <nav
        className="absolute flex items-center uppercase"
        style={{
          left: heroLayout.nav.left,
          top: heroLayout.nav.top,
          gap: heroLayout.nav.gap,
          fontSize: heroLayout.nav.fontSize,
          fontWeight: 600,
          letterSpacing: heroLayout.nav.letterSpacing,
        }}
      >
        {navItems.map((item) => (
          <a key={item.href} href={item.href} className="transition-opacity hover:opacity-60">
            {item.label}
          </a>
        ))}
      </nav>

      <div
        className="absolute flex items-center border border-black/85"
        style={{
          left: heroLayout.toggle.left,
          top: heroLayout.toggle.top,
          width: heroLayout.toggle.width,
          height: heroLayout.toggle.height,
          borderWidth: heroLayout.toggle.borderWidth,
          borderRadius: heroLayout.toggle.radius,
          paddingInline: heroLayout.toggle.paddingX,
        }}
      >
        <div
          className="ml-auto rounded-full bg-black"
          style={{
            width: heroLayout.toggle.dotSize,
            height: heroLayout.toggle.dotSize,
          }}
        />
      </div>
    </header>
  );
}
