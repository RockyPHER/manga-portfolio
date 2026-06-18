# ARCHITECTURE.md

# Portfolio — Manga Editorial Single Page

## 1. Visão do projeto

Este projeto é um portfólio pessoal em formato de página única, inspirado na gramática visual de mangás autorais em preto e branco.

O objetivo não é criar um site com “tema de anime”, mas sim uma interface editorial que usa composição de mangá/HQ como linguagem estrutural: quadros irregulares, hierarquia dramática, grandes ilustrações, áreas de respiro, texto sobreposto e sensação de leitura sequencial.

A página deve comunicar uma identidade profissional autoral, madura e sofisticada: software, escrita, psicologia, estrutura e criação.

Frase central do projeto:

> Eu transformo pensamento em estrutura.

---

## 2. Princípios de design

### 2.1. Mangá como gramática, não decoração

O projeto deve usar referências de mangá/HQ de forma estrutural:

- painéis irregulares;
- composição assimétrica;
- contraste entre vazio e detalhe;
- texto interagindo com imagem;
- cenas longas de respiro entre informações;
- quadros de impacto para seções importantes;
- sensação de página viva em scroll vertical.

Evitar:

- onomatopeias;
- estética infantilizada;
- balões de fala caricatos;
- excesso de efeitos;
- fan-art explícito;
- fontes de quadrinho;
- referências diretas a personagens ou obras existentes.

---

### 2.2. Preto e branco como identidade

A interface deve ser majoritariamente monocromática:

- preto;
- branco;
- off-white;
- cinzas;
- textura sutil de papel;
- sombras secas;
- hachuras;
- retícula discreta;
- pinceladas e manchas de tinta com parcimônia.

Cores de acento devem ser evitadas no MVP. Caso sejam usadas, devem aparecer em menos de 5% da interface.

---

### 2.3. Página única como narrativa

A home não deve parecer uma landing page tradicional.

Ela deve se comportar como uma prancha vertical expandida, onde o usuário percorre uma sequência de quadros:

1. abertura;
2. manifesto;
3. paisagem de respiro;
4. projetos;
5. método;
6. nova pausa visual;
7. notas;
8. contato.

O scroll deve parecer leitura, não navegação comum.

---

## 3. Stack técnica

### 3.1. Core

- Next.js
- TypeScript
- React
- App Router
- Tailwind CSS

### 3.2. Animação

Para o MVP:

- Motion for React

Uso previsto:

- reveal on scroll;
- parallax leve;
- animação de entrada dos painéis;
- deslocamento sutil de ilustrações;
- transições de opacidade;
- interação de hover em cards.

Para uma versão mais avançada:

- GSAP
- ScrollTrigger

Uso previsto:

- pinning de painéis;
- sequências de scroll mais cinematográficas;
- camadas com scrub;
- controle fino de parallax;
- transições longas entre seções.

Regra:

> Não usar GSAP no MVP se Motion for suficiente.

---

### 3.3. Conteúdo

No MVP, todo conteúdo pode ficar em arquivos TypeScript estáticos.

Em uma segunda fase, migrar para:

- MDX para notas;
- coleção local de projetos;
- metadata por arquivo;
- geração estática de páginas internas.

---

### 3.4. Assets

Tipos de assets previstos:

- ilustrações principais em PNG, WebP ou AVIF;
- texturas de papel;
- manchas de tinta em SVG ou PNG transparente;
- molduras irregulares em SVG;
- thumbnails dos projetos;
- ícones simples em SVG.

Regra:

> Toda arte usada no projeto deve ser original, licenciada ou gerada especificamente para o portfólio. Não usar painéis reais de mangás publicados.

---

## 4. Estrutura de pastas

```txt
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    metadata.ts

  components/
    layout/
      Header.tsx
      Footer.tsx
      PageFrame.tsx

    manga/
      MangaPanel.tsx
      PanelGrid.tsx
      InkFrame.tsx
      InfoBubble.tsx
      LandscapeBreak.tsx
      LayeredTitle.tsx
      ScrollIndicator.tsx

    sections/
      HeroSection.tsx
      ManifestoBreak.tsx
      ProjectsSection.tsx
      MethodSection.tsx
      NotesSection.tsx
      ContactSection.tsx

    ui/
      LinkButton.tsx
      SectionLabel.tsx
      ProjectCard.tsx
      NoteCard.tsx

  content/
    projects.ts
    notes.ts
    manifesto.ts
    method.ts

  lib/
    cn.ts
    motion.ts
    constants.ts

  styles/
    tokens.css
    textures.css
    manga.css

  assets/
    images/
      hero-figure.webp
      landscape-01.webp
      landscape-02.webp
      project-prometeus.webp
      project-ttasker.webp
      project-techwiz.webp

    textures/
      paper.webp
      ink-splatter-01.png
      ink-splatter-02.png

    frames/
      panel-frame-01.svg
      panel-frame-02.svg
      panel-frame-03.svg

    icons/
      github.svg
      linkedin.svg
      mail.svg
```

---

## 5. Componentes principais

## 5.1. `MangaPanel`

Componente base para qualquer quadro da página.

Responsabilidades:

- aplicar borda;
- aceitar variação de formato;
- controlar overflow;
- receber children;
- permitir inclinação leve;
- permitir imagem de fundo;
- permitir textura;
- permitir camadas internas.

Exemplo conceitual:

```tsx
<MangaPanel variant="tilted" size="wide">
  <h2>Projects</h2>
  <p>Sistemas que escrevi, produtos que construí.</p>
</MangaPanel>
```

Props sugeridas:

```ts
type MangaPanelProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "tilted" | "tall" | "wide" | "splash" | "quiet";
  background?: string;
  texture?: boolean;
  overflow?: "hidden" | "visible";
};
```

---

## 5.2. `InfoBubble`

Balão informativo circular ou oval.

Importante:

- não deve parecer balão de fala infantil;
- deve funcionar como nota editorial;
- pode flutuar sobre paisagens ou hero section;
- deve ter texto curto.

Props sugeridas:

```ts
type InfoBubbleProps = {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
};
```

---

## 5.3. `LandscapeBreak`

Seção de descanso visual entre blocos densos.

Responsabilidades:

- renderizar imagem longa horizontal ou vertical;
- aplicar parallax leve;
- funcionar como pausa contemplativa;
- permitir texto mínimo ou nenhum texto.

Props sugeridas:

```ts
type LandscapeBreakProps = {
  image: string;
  alt: string;
  className?: string;
  parallax?: boolean;
};
```

---

## 5.4. `LayeredTitle`

Título grande com sobreposição entre texto e imagem.

Uso principal:

- hero section;
- títulos de capítulos;
- títulos sobrepostos a ilustrações.

Responsabilidades:

- controlar z-index de texto e imagem;
- permitir parte do texto atrás da figura;
- manter legibilidade;
- ser responsivo.

---

## 5.5. `ProjectCard`

Card de projeto em formato de painel.

Conteúdo:

- categoria;
- nome;
- descrição curta;
- thumbnail/mockup;
- stack;
- link de detalhes;
- link GitHub/demo quando existir.

Props sugeridas:

```ts
type ProjectCardProps = {
  title: string;
  category: string;
  description: string;
  image: string;
  href?: string;
  github?: string;
  stack?: string[];
};
```

---

## 6. Seções da página

## 6.1. Hero Section

Objetivo:

Criar impacto imediato e estabelecer a identidade visual do portfólio.

Elementos:

- header minimalista;
- nome “Davidson Amaro”;
- ilustração principal original;
- frase manifesto;
- keywords;
- bolha informativa;
- textura de tinta;
- indicador de scroll.

Conteúdo sugerido:

```txt
Davidson Amaro

EU TRANSFORMO
PENSAMENTO
EM ESTRUTURA

Software. Writing.
Psychology. Structure. Art.
```

Bolha sugerida:

```txt
Crio sistemas,
escrevo ideias
e desenho clareza
para transformar
complexidade em
direção e impacto.
```

Comportamento:

- o texto principal pode passar parcialmente atrás da ilustração;
- a figura pode ter movimento sutil no scroll;
- manchas de tinta podem se deslocar em velocidade diferente;
- o indicador de scroll deve desaparecer ao avançar.

---

## 6.2. Manifesto Break

Objetivo:

Criar uma pausa visual logo após o hero.

Formato:

- painel largo com paisagem em preto e branco;
- figura contemplativa pequena;
- bolha com texto curto.

Texto sugerido:

```txt
Entre lógica e intuição,
impacto e essência,
eu crio pontes que tornam
ideias reais e relevantes.
```

Comportamento:

- imagem em parallax lento;
- bolha fixa dentro do painel;
- leve entrada por opacidade.

---

## 6.3. Projects Section

Objetivo:

Mostrar projetos como sistemas autorais, não apenas cards técnicos.

Layout:

- painel de título à esquerda;
- três cards principais à direita;
- painel vertical ilustrativo no canto direito.

Projetos iniciais:

1. Prometeus
2. Ttasker
3. TechWiz

Texto da seção:

```txt
Sistemas que escrevi,
produtos que construí,
histórias que ajudaram
pessoas a avançarem.
```

Cada projeto deve conter:

- nome;
- categoria;
- descrição conceitual;
- stack;
- imagem/mockup;
- CTA discreto.

Exemplo para Prometeus:

```txt
Prometeus

Plataforma integrada de pesquisa,
anotação e escrita técnica.

Um sistema para transformar leitura,
referência e produção textual em
fluxo contínuo de pensamento estruturado.
```

---

## 6.4. Method Section

Objetivo:

Explicar o modo de pensar do criador.

Formato:

- painel de introdução;
- quatro princípios em colunas;
- ícones abstratos em tinta ou SVG.

Princípios:

1. Compreender
2. Estruturar
3. Construir
4. Evoluir

Texto sugerido:

```txt
Uma abordagem que une psicologia,
design de sistemas e engenharia para
criar soluções humanas, sustentáveis
e elegantes.
```

Descrição dos princípios:

```txt
COMPREENDER
Mergulho profundo para entender pessoas,
contexto e a raiz dos problemas.

ESTRUTURAR
Transformo insights em sistemas,
modelos e fluxos claros e testáveis.

CONSTRUIR
Desenvolvo software, conteúdo e experiências
com precisão e propósito.

EVOLUIR
Meço impacto, aprendo e itero
para gerar valor contínuo.
```

---

## 6.5. Second Landscape Break

Objetivo:

Dar respiro antes das seções finais.

Formato:

- painel horizontal longo;
- paisagem minimalista;
- montanhas, neblina, figura distante;
- pouco ou nenhum texto.

Comportamento:

- parallax muito sutil;
- efeito de profundidade entre fundo e primeiro plano;
- serve como “silêncio visual”.

---

## 6.6. Notes Section

Objetivo:

Mostrar pensamento, escrita e bastidores.

Formato:

- painel de título;
- lista de notas/artigos;
- thumbnails pequenas;
- datas;
- títulos curtos.

Texto:

```txt
Reflexões, bastidores e sistemas
de pensamento em constante evolução.
```

Notas iniciais fictícias ou reais:

```txt
A clareza como vantagem composta
Sobre construir com profundidade
Menos ruído, mais sinal e significado
```

No MVP, as notas podem ser estáticas.

Depois, podem virar MDX.

---

## 6.7. Contact Section

Objetivo:

Encerrar a narrativa com elegância.

Formato:

- painel grande;
- texto curto;
- links;
- ilustração lateral de tinta, bambu, montanha, papel ou abstrato.

Texto sugerido:

```txt
Vamos criar algo que importa.
Estou aberto a colaborações,
projetos e boas conversas.
```

Links:

- e-mail;
- LinkedIn;
- GitHub.

---

## 7. Animações

## 7.1. Regras gerais

As animações devem reforçar leitura e profundidade, não disputar atenção.

Evitar:

- excesso de bounce;
- animações rápidas demais;
- efeitos chamativos;
- entrada exagerada de todos os elementos;
- parallax forte em blocos de texto.

Preferir:

- fade in;
- deslocamento sutil no eixo Y;
- parallax leve em paisagens;
- movimento mais lento em ilustrações grandes;
- stagger discreto em cards;
- hover com elevação mínima.

---

## 7.2. Animações do MVP

Implementar com Motion for React:

- `whileInView` para entrada de seções;
- `useScroll` para progresso global;
- `useTransform` para parallax leve;
- `motion.div` para deslocamentos suaves;
- `prefers-reduced-motion` respeitado.

---

## 7.3. Animações avançadas

Implementar com GSAP + ScrollTrigger apenas se necessário:

- pinning do hero;
- transições entre painéis;
- scrub de camadas;
- sequência de abertura;
- controle mais fino de paisagens longas.

---

## 8. Responsividade

## 8.1. Desktop

Desktop é a experiência principal.

Características:

- layout largo;
- painéis irregulares;
- sobreposições;
- parallax;
- quadros diagonais;
- tipografia grande;
- paisagens horizontais.

---

## 8.2. Tablet

A composição deve ser simplificada, mas manter identidade.

Estratégias:

- reduzir sobreposição;
- reorganizar painéis em duas colunas;
- manter algumas inclinações;
- diminuir hero;
- preservar paisagens longas.

---

## 8.3. Mobile

No mobile, legibilidade vence composição.

Estratégias:

- transformar painéis em coluna única;
- reduzir inclinações fortes;
- limitar parallax;
- manter textura e bordas;
- usar hero mais vertical;
- esconder alguns elementos decorativos;
- trocar paisagens horizontais por recortes verticais;
- garantir que texto nunca dependa de sobreposição complexa.

Regra:

> O mobile deve parecer uma versão editorial simplificada, não uma versão quebrada do desktop.

---

## 9. Acessibilidade

Requisitos mínimos:

- HTML semântico;
- contraste adequado;
- `alt` em imagens informativas;
- `aria-hidden` em imagens puramente decorativas;
- navegação por teclado;
- links com foco visível;
- respeito a `prefers-reduced-motion`;
- texto real em HTML, não texto dentro de imagem;
- performance boa em redes lentas.

---

## 10. Performance

Regras:

- otimizar imagens com `next/image`;
- usar formatos modernos quando possível;
- evitar imagens gigantes sem compressão;
- lazy loading em imagens abaixo da dobra;
- reduzir JS de animação;
- carregar fontes com `next/font`;
- evitar bibliotecas pesadas sem necessidade;
- manter o MVP estático sempre que possível.

Meta:

- página visualmente rica;
- carregamento rápido;
- animação fluida;
- boa experiência mobile.

---

## 11. SEO e metadata

Mesmo sendo uma página autoral, o projeto deve ter metadata profissional.

Metadata inicial:

```txt
Title:
Davidson Amaro — Software, Writing & Structure

Description:
Portfólio autoral de Davidson Amaro. Software, escrita, psicologia e sistemas para transformar pensamento em estrutura.
```

Open Graph:

- imagem gerada a partir do hero;
- título curto;
- descrição forte;
- URL do portfólio.

---

## 12. Estados do projeto

## 12.1. MVP

O MVP deve conter:

- hero completo;
- uma paisagem de respiro;
- seção de projetos com 3 projetos;
- seção de método;
- segunda paisagem de respiro;
- seção de notas estática;
- seção de contato;
- responsividade básica;
- parallax leve;
- assets provisórios.

Não incluir no MVP:

- CMS;
- blog completo;
- página interna de projeto;
- animações complexas com GSAP;
- dashboard;
- backend;
- autenticação;
- dark/light mode.

---

## 12.2. Versão 2

Adicionar:

- páginas internas de projeto;
- notas em MDX;
- filtros de projeto;
- animações avançadas;
- OG images dinâmicas;
- refinamento de ilustrações;
- versão em inglês;
- página `/lab` ou `/archive`.

---

## 12.3. Versão 3

Adicionar:

- ensaios completos;
- estudos de caso;
- galeria de experimentos;
- integração com GitHub;
- geração dinâmica de conteúdo;
- CMS local ou headless se necessário.

---

## 13. Nomenclatura visual

Usar termos como:

- capítulo;
- painel;
- fragmento;
- arquivo;
- nota;
- método;
- sistema;
- estrutura;
- respiro;
- paisagem;
- manifesto.

Evitar termos excessivamente genéricos:

- features;
- services;
- skills;
- about me tradicional;
- my journey;
- passion;
- timeline motivacional.

---

## 14. Conteúdo inicial

### Hero

```txt
Davidson Amaro

EU TRANSFORMO
PENSAMENTO
EM ESTRUTURA

Software. Writing.
Psychology. Structure. Art.
```

### Manifesto curto

```txt
Crio sistemas,
escrevo ideias
e desenho clareza
para transformar
complexidade em
direção e impacto.
```

### Texto de apoio

```txt
Entre lógica e intuição,
impacto e essência,
eu crio pontes que tornam
ideias reais e relevantes.
```

---

## 15. Decisões técnicas iniciais

- Usar Next.js com App Router.
- Usar TypeScript strict.
- Usar Tailwind CSS.
- Usar Motion for React no MVP.
- Evitar GSAP no primeiro corte.
- Criar componentes específicos para a linguagem manga/editorial.
- Separar conteúdo em arquivos TypeScript.
- Usar imagens originais ou geradas especificamente para o projeto.
- Priorizar desktop, mas garantir mobile legível.
- Não criar backend.
- Não usar banco de dados.
- Não usar CMS no MVP.

---

## 16. Critério de sucesso

O projeto será considerado bem-sucedido se:

1. parecer autoral e memorável;
2. não parecer template de portfólio;
3. comunicar software, escrita, psicologia e estrutura;
4. mantiver leitura clara;
5. tiver boa performance;
6. funcionar em mobile;
7. preservar a estética monocromática;
8. usar mangá como composição, não como fantasia visual;
9. conseguir ser artístico e profissional ao mesmo tempo.

---

## 17. Frase-guia

> Uma página viva, construída como uma prancha de mangá editorial, onde cada quadro apresenta uma camada da minha forma de pensar, criar e estruturar.
