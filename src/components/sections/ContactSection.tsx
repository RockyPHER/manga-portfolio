import { MangaInkLayer } from "@/components/manga/MangaInkLayer";
import { MangaPanel } from "@/components/manga/MangaPanel";

export function ContactSection() {
  return (
    <section id="contact" className="px-6 pt-10 pb-6 md:px-10 md:pt-12">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <MangaPanel frame="softIrregular" innerClassName="p-8 md:p-10">
          <p className="font-mono text-[0.68rem] tracking-[0.18em] text-black/72 uppercase">
            04 — Capítulo
          </p>
          <h2 className="font-display mt-4 text-5xl tracking-[-0.07em] md:text-7xl">Contact</h2>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-black/82">
            Vamos criar algo que importa.
            <br />
            Estou aberto a colaborações,
            <br />
            projetos e boas conversas.
          </p>

          <div className="mt-10 space-y-4 font-mono text-[0.72rem] tracking-[0.16em] text-black/72 uppercase">
            <a
              href="https://github.com/RockyPHER"
              target="_blank"
              rel="noreferrer"
              className="block w-fit border-b border-black pb-1 transition-opacity hover:opacity-60"
            >
              GitHub → RockyPHER
            </a>
            <p>E-mail e LinkedIn entram na próxima versão.</p>
          </div>
        </MangaPanel>

        <MangaPanel
          frame="verticalSide"
          className="min-h-[320px]"
          innerClassName="relative h-full min-h-[320px]"
        >
          <MangaInkLayer
            src="/icon4.png"
            className="right-[-6%] bottom-[-6%] h-[84%] w-[84%] opacity-85"
            imageClassName="object-contain object-bottom-right"
          />
          <MangaInkLayer
            src="/icon3.png"
            className="top-[10%] left-[6%] h-[36%] w-[36%] opacity-26"
            imageClassName="object-contain object-top-left"
          />
          <div className="absolute right-6 bottom-6 left-6 bg-white/92 p-4 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
            <p className="font-mono text-[0.66rem] tracking-[0.18em] text-black/64 uppercase">
              Placeholder visual
            </p>
            <p className="mt-2 text-sm leading-relaxed text-black/78">
              Arte lateral da seção de contato ainda não foi definida. Estou usando uma composição
              provisória em tinta.
            </p>
          </div>
        </MangaPanel>
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-black/15 px-2 pt-4 text-[0.7rem] text-black/65 md:flex-row md:items-center md:justify-between">
        <p>© 2026 Davidson Amaro. Todos os direitos reservados.</p>
        <p>Feito com intenção. Construído com estrutura.</p>
      </div>
    </section>
  );
}
