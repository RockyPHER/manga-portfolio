export const projectsSection = {
  chapter: "01",
  title: "Projects",
  description:
    "Sistemas que escrevi, produtos que construí e experiências que organizam pensamento, ação e conhecimento.",
  ctaLabel: "Ver todos os projetos →",
  ctaHref: "#projects",
} as const;

export const projects = [
  {
    title: "Prometeus",
    category: "Plataforma Web",
    description:
      "Plataforma integrada de pesquisa, anotação e escrita técnica para transformar leitura e referência em fluxo contínuo de pensamento estruturado.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "#prometeus",
    footerLabel: "Detalhes do projeto →",
    preview: "workspace",
  },
  {
    title: "Ttasker",
    category: "Software de Produtividade",
    description:
      "Sistema de execução de tarefas com timer, checklist e fluxo de foco para converter intenção em ação concreta.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "#ttasker",
    footerLabel: "Detalhes do projeto →",
    preview: "system",
  },
  {
    title: "TechWiz",
    category: "Backend / API",
    description:
      "API estruturada com foco em organização de dados, consistência técnica e base sólida para serviços web.",
    stack: ["C#", "ASP.NET Core", "MySQL", "Docker"],
    href: "#techwiz",
    footerLabel: "Detalhes do projeto →",
    preview: "essay",
  },
] as const;
