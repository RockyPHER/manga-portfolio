import Image from "next/image";

import { MangaPanel } from "@/components/manga/MangaPanel";
import { methodSection, principles } from "@/content/method";

export function MethodSection() {
  return (
    <section id="method" className="px-6 py-12 md:px-10 md:py-16">
      <div className="grid gap-6 md:grid-cols-[0.8fr_2fr]">
        <MangaPanel frame="tiltedLeft" innerClassName="p-8 md:p-10">
          <p className="font-mono text-[0.68rem] tracking-[0.18em] text-black/72 uppercase">
            {methodSection.chapter} — Capítulo
          </p>
          <h2 className="font-display mt-4 text-5xl tracking-[-0.07em] md:text-7xl">
            {methodSection.title}
          </h2>
          <p className="mt-8 max-w-sm text-sm leading-relaxed md:text-[0.95rem]">
            {methodSection.description}
          </p>
          <a
            href={methodSection.ctaHref}
            className="mt-8 inline-block border-b border-black pb-1 font-mono text-[0.7rem] tracking-[0.16em] uppercase"
          >
            {methodSection.ctaLabel}
          </a>
        </MangaPanel>

        <div className="grid gap-0 divide-y divide-black/20 md:grid-cols-4 md:divide-x md:divide-y-0">
          {principles.map((principle) => (
            <div key={principle.title} className="px-6 py-10 text-center md:px-7">
              <div className="relative mx-auto h-16 w-16">
                <Image src={principle.icon} alt="" fill sizes="64px" className="object-contain" />
              </div>

              <h3 className="mt-8 font-mono text-[0.68rem] font-bold tracking-[0.18em] uppercase">
                {principle.title}
              </h3>

              <p className="mt-5 text-sm leading-relaxed text-black/76">{principle.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
