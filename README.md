# PixelCode

Site pessoal da PixelCode, com duas rotas:

- **`/`**: landing page "em construção". Tem um único objetivo: levar o visitante para o Instagram [@pixelcode.com.br](https://www.instagram.com/pixelcode.com.br/).
- **`/portfolio`**: portfólio pessoal com projetos da faculdade, projetos pessoais e trajetória. Ainda em desenvolvimento e fora do Google (`noindex`).

![Imagem de compartilhamento do site](public/og.jpg)

## Sumário

- [Stack](#stack)
- [Como rodar](#como-rodar)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como a página funciona](#como-a-página-funciona)
- [Portfólio (`/portfolio`)](#portfólio-portfolio)
- [Identidade visual](#identidade-visual)
- [Guia rápido de edição](#guia-rápido-de-edição)
- [Acessibilidade e performance](#acessibilidade-e-performance)
- [Pendências conhecidas](#pendências-conhecidas)

## Stack

| Ferramenta                                  | Versão           | Para quê                                                                          |
| ------------------------------------------- | ---------------- | --------------------------------------------------------------------------------- |
| [Next.js](https://nextjs.org/) (App Router) | 14.0.4           | Framework e build                                                                 |
| React                                       | 18               | Interface                                                                         |
| TypeScript                                  | 5                | Tipagem                                                                           |
| [Tailwind CSS](https://tailwindcss.com/)    | 3.3              | Estilos                                                                           |
| `next/font/google`                          | (vem com o Next) | Fontes Space Grotesk e Silkscreen, baixadas no build e servidas pelo próprio site |
| ESLint + Prettier                           | 8 / 3            | Padrão de código (com `prettier-plugin-tailwindcss` para ordenar as classes)      |

## Como rodar

Pré-requisito: Node.js 18.17 ou superior (exigência do Next.js 14).

```bash
npm install      # instala as dependências
npm run dev      # servidor de desenvolvimento em http://localhost:3000
npm run build    # build de produção (roda o lint antes)
npm run start    # serve o build de produção
npm run lint     # só o lint
```

> O projeto tem `package-lock.json` (npm) e `bun.lock` (Bun). Use sempre o mesmo gerenciador para não dessincronizar os dois.

> **Deu erro estranho de CSS ou de classe que "não existe" no `npm run dev`?** Pare o servidor, apague a pasta `.next` (`Remove-Item -Recurse -Force .next` no PowerShell) e rode de novo. Isso limpa o cache do Next.

O build gera a rota `/` como página estática (pré-renderizada), então ela pode ser hospedada em qualquer serviço que rode Next.js.

## Estrutura de pastas

```
PixelCode/
├── public/
│   ├── fundo-edit.jpg       # foto de fundo do hero (em uso)
│   ├── logo-pixel.svg       # logo (em uso)
│   ├── instagram.svg        # ícone do Instagram (em uso)
│   ├── og.jpg               # imagem de compartilhamento 1200x630 (em uso)
│   └── ...                  # outros SVGs e o fundo.jpg original, sem uso no momento
├── src/
│   ├── app/
│   │   ├── layout.tsx         # HTML raiz, fontes e metadados (SEO e compartilhamento)
│   │   ├── page.tsx           # a landing page "em obras" (rota /)
│   │   ├── portfolio/
│   │   │   └── page.tsx       # o portfólio (rota /portfolio)
│   │   ├── globals.css        # estilos base e componentes (botões, fita, letreiro, grade)
│   │   ├── CountdownTimer.tsx # contador regressivo, sem uso no momento
│   │   └── favicon.ico
│   ├── components/portfolio/  # peças do portfólio (seção, card, linha do tempo, contato)
│   └── content/
│       └── portfolio.ts       # TODO o conteúdo do portfólio (textos, projetos, contatos)
├── tailwind.config.ts       # cores, fontes e animações da marca
└── next.config.js
```

## Como a página funciona

A página é uma única tela (hero) que ocupa 100% da altura do dispositivo. Ela é montada em camadas, de trás para frente:

```
┌─────────────────────────────────────────────┐
│ header: logo (link para "/")                │
│                                             │
│            [● EM CONSTRUÇÃO]                │  selo em fonte pixel
│           Site em obras.                    │  título (h1)
│   Enquanto a gente constrói, acompanha...   │  subtítulo
│          [ SIGA NO INSTAGRAM ]              │  CTA principal
│            @pixelcode.com.br                │  link secundário
│                                             │
│ ~~~~~ EM CONSTRUÇÃO ✦ PIXEL CODE ✦ ~~~~~~~  │  fita de obra animada
└─────────────────────────────────────────────┘
  atrás de tudo: foto de fundo + 2 camadas de escurecimento
```

### `src/app/layout.tsx`

- **Fontes:** carrega `Space_Grotesk` (texto e títulos) e `Silkscreen` (detalhes em pixel) com `next/font/google`. Cada fonte vira uma variável CSS (`--font-sans` e `--font-pixel`) aplicada no `<html>`, e o Tailwind usa essas variáveis nas classes `font-sans` e `font-pixel`.
- **Metadados:** título, descrição, Open Graph e Twitter Card. É isso que define como o link aparece quando é compartilhado no WhatsApp, Instagram, LinkedIn etc.
- **`metadataBase`:** domínio usado para montar a URL absoluta da imagem `og.jpg`. Lê `NEXT_PUBLIC_SITE_URL` e, se a variável não existir, usa `https://pixelcode.com.br`.
- **`viewport.themeColor`:** cor da barra do navegador no celular (`#0B0B0C`).

### `src/app/page.tsx`

Constantes no topo do arquivo concentram o que mais muda:

```tsx
const INSTAGRAM_URL = "https://www.instagram.com/pixelcode.com.br/";
const INSTAGRAM_HANDLE = "@pixelcode.com.br";
const TAPE_TEXT = ["Em construção", "Pixel Code", "Em breve"];
```

Blocos da página, na ordem do código:

1. **`<main>`:** container `relative isolate` com altura mínima de `100svh` (altura real da tela, inclusive no celular com a barra do navegador).
2. **Foto de fundo:** `next/image` com `fill` + `object-cover` e `priority`, para carregar primeiro. No celular, o enquadramento é deslocado (`object-[30%_center]`) para manter o pedreiro visível.
3. **Overlays:** dois `div` decorativos. Um gradiente vertical escurece o topo (contraste da logo) e a base (contraste da fita), e um gradiente radial escurece o centro, atrás do texto.
4. **Header:** só a logo, com link para a home.
5. **Hero (`<section>`):** selo, título, subtítulo, botão e @. Cada elemento entra com a animação `fade-up`, com atraso escalonado (`[animation-delay:120ms]`, `240ms`...).
6. **Fita de obra:** faixa girada `-2°` e um pouco mais larga que a tela (`w-[110vw]`), para parecer uma fita colada atravessando a página. O texto passa em loop pelo componente `TapeGroup`.

### `src/app/globals.css`

Organizado nas camadas do Tailwind:

- **`@layer base`:** estilos globais (fundo grafite, fonte padrão, tamanhos de `h1`/`h2`/`h3`, cor de seleção de texto).
- **`@layer components`:** classes reutilizáveis:
  - `.btn-instagram`: botão em pílula com o gradiente do Instagram, efeito ao passar o mouse e foco visível para teclado.
  - `.tape`: a fita verde-limão com listras zebradas em cima e embaixo (`::before` e `::after`).
  - `.marquee` e `.marquee__track`: o letreiro em loop.

**Como o loop do letreiro funciona:** o `TapeGroup` é renderizado duas vezes, lado a lado, dentro de `.marquee__track`. A animação move o trilho de `0` a `-50%`, ou seja, exatamente a largura de um grupo. Quando termina, o segundo grupo está no lugar exato do primeiro e a animação recomeça sem salto visível.

### `tailwind.config.ts`

Estende o tema padrão com:

- **Cores:** `brand` e `ink` (detalhes em [Identidade visual](#identidade-visual)).
- **Fontes:** `font-sans` e `font-pixel`, ligadas às variáveis do `layout.tsx`.
- **Animações:** `animate-fade-up` (entrada de 0,8s) e `animate-marquee` (letreiro, 40s por volta).

## Portfólio (`/portfolio`)

Página única com navegação por âncoras e header fixo no topo. Usa a mesma identidade da home (grafite, verde-limão, Space Grotesk e Silkscreen).

```
┌───────────────────────────────────────────────────────────┐
│ logo               Sobre  Projetos  Trajetória  [Contato] │  header fixo
├───────────────────────────────────────────────────────────┤
│ [● PORTFÓLIO]                   ┌ sobre-mim.ts ───────┐   │
│ Oi, eu sou o Lucas.             │ const lucas = {     │   │  hero + cartão
│ role / headline                 │   stack: [...],     │   │  de "código"
│ [Ver projetos] [Fale comigo]    └─────────────────────┘   │
├───────────────────────────────────────────────────────────┤
│ 01 Sobre        bio                  ferramentas          │
│ 02 Projetos     [card] [espaço reservado] [espaço...]     │
│ 03 Trajetória   linha do tempo                            │
│ 04 Contato      bloco verde: WhatsApp · E-mail · Instagram│
├───────────────────────────────────────────────────────────┤
│ © ano · PixelCode                       Voltar ao topo ↑  │
└───────────────────────────────────────────────────────────┘
```

### Onde editar o conteúdo

**Tudo sai de `src/content/portfolio.ts`.** Para atualizar o portfólio, quase nunca é preciso mexer nos componentes.

| Bloco               | O que preencher                                                                                                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile`           | `name`, `firstName`, `role` (linha curta abaixo do nome), `headline`, `bio` (1 a 3 parágrafos), `stack` (ferramentas), `currentlyBuilding`                                                                                  |
| `contacts`          | `email`, `whatsapp` (só números, com DDI e DDD: `5511999999999`), `whatsappMessage` (texto que já vem escrito), `instagram`                                                                                                 |
| `projects`          | Lista de projetos. Cada um tem `title`, `description`, `category` (`"Faculdade"` ou `"Pessoal"`), `status` (`"Em andamento"` ou `"Concluído"`), `tags`, e opcionalmente `year` e `links`. Há um modelo comentado no arquivo |
| `PROJECT_SLOTS_MIN` | Quantidade mínima de cards na grade. Se houver menos projetos que isso, o resto vira "Próximo projeto: em construção"                                                                                                       |
| `journey`           | Itens da linha do tempo, do mais antigo para o mais recente: `period`, `title`, `place` (opcional), `description`                                                                                                           |

### Conteúdo pendente: dev x site no ar

Campos vazios (`""` ou `[]`) não quebram a página. O componente `Pending` cuida disso:

| Situação                               | `npm run dev`                           | Site publicado          |
| -------------------------------------- | --------------------------------------- | ----------------------- |
| `role` vazio                           | Caixa tracejada dizendo o que preencher | Não aparece nada        |
| `bio` ou `journey` vazios              | Caixa tracejada dizendo o que preencher | Selo "Em breve"         |
| `email` ou `whatsapp` vazios           | Botão tracejado "preencher contacts.…"  | O botão some            |
| Menos projetos que `PROJECT_SLOTS_MIN` | Cards "Próximo projeto"                 | Cards "Próximo projeto" |

Assim dá para publicar a qualquer momento sem link quebrado nem texto de exemplo no ar.

### Componentes (`src/components/portfolio/`)

| Arquivo           | O que faz                                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Section.tsx`     | Moldura padrão das seções: número em fonte pixel + título + linha, com `id` para as âncoras do menu                                                                                  |
| `ProjectCard.tsx` | `ProjectCard` (card com categoria, status, tecnologias e links) e `ProjectSlot` (espaço reservado). Links que começam com `/` usam o `<Link>` do Next; os externos abrem em nova aba |
| `Timeline.tsx`    | Linha do tempo vertical; o marcador quadrado é o "pixel"                                                                                                                             |
| `Contact.tsx`     | Botões de WhatsApp (`wa.me` com mensagem pronta), e-mail (`mailto:`) e Instagram                                                                                                     |
| `Pending.tsx`     | `Pending` (aviso de conteúdo pendente) e `DevOnly` (só renderiza no `npm run dev`)                                                                                                   |

O header, o cartão de código e o rodapé ficam no próprio `src/app/portfolio/page.tsx`.

### Classes novas no `globals.css`

| Classe         | Uso                                                                  |
| -------------- | -------------------------------------------------------------------- |
| `.badge`       | Selo em fonte pixel com contorno verde ("Portfólio")                 |
| `.btn-primary` | Botão verde-limão com texto grafite                                  |
| `.btn-ghost`   | Botão só com contorno                                                |
| `.bg-grid`     | Grade sutil "de pixels" no fundo do hero                             |
| `.stripes`     | Listras de fita de obra (topo do bloco de contato, cards reservados) |

### Antes de lançar

1. Preencher o que falta em `src/content/portfolio.ts` (role, bio, trajetória, e-mail e WhatsApp).
2. Remover a linha `robots: { index: false, follow: false }` dos metadados em `src/app/portfolio/page.tsx`.
3. Decidir como a home vai apontar para o portfólio (link no header da home ou trocar a home de vez).

## Identidade visual

| Token               | Valor                           | Uso                                                                   |
| ------------------- | ------------------------------- | --------------------------------------------------------------------- |
| `brand`             | `#C1FF72`                       | Verde-limão da logo. Única cor de destaque: "obras", selo, fita, foco |
| `ink`               | `#0B0B0C`                       | Grafite quase preto. Fundo e overlays                                 |
| branco              | `#FFFFFF`                       | Textos (com opacidade 90%/60% para hierarquia)                        |
| gradiente Instagram | roxo → rosa → laranja → amarelo | Só no botão do CTA                                                    |

| Fonte         | Classe               | Uso                                                       |
| ------------- | -------------------- | --------------------------------------------------------- |
| Space Grotesk | `font-sans` (padrão) | Título, subtítulo, botão                                  |
| Silkscreen    | `font-pixel`         | Selo, @ do perfil e fita, conversando com a logo pixelada |

> **Atenção à opacidade:** a escala padrão do Tailwind 3.3 só tem `0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100`. Classes como `text-white/85` ou `via-ink/55` **não geram CSS** e falham em silêncio. Para valores fora da escala, use a forma arbitrária: `text-white/[0.85]`.

## Guia rápido de edição

| Quero...                                                     | Onde                                                                                             |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Trocar o link ou o @ do Instagram                            | Constantes `INSTAGRAM_URL` e `INSTAGRAM_HANDLE` em `page.tsx`                                    |
| Mudar o texto da fita                                        | Array `TAPE_TEXT` em `page.tsx`                                                                  |
| Editar textos, projetos, trajetória ou contatos do portfólio | `src/content/portfolio.ts`                                                                       |
| Mudar a velocidade da fita                                   | `animation.marquee` em `tailwind.config.ts` (maior = mais lento)                                 |
| Trocar a cor de destaque                                     | `colors.brand` em `tailwind.config.ts`                                                           |
| Trocar a foto de fundo                                       | Coloque a nova imagem em `public/` e altere o `src` do primeiro `<Image>` em `page.tsx`          |
| Deixar a foto mais clara ou escura                           | Classes `from-ink/75 via-ink/40 to-ink/90` e o `rgba(...,0.7)` do gradiente radial em `page.tsx` |
| Mudar título e descrição para Google e compartilhamento      | Constantes `title` e `description` em `layout.tsx`                                               |
| Trocar a imagem de compartilhamento                          | Substitua `public/og.jpg` (1200x630 px)                                                          |
| Configurar o domínio                                         | Variável de ambiente `NEXT_PUBLIC_SITE_URL` ou o valor padrão em `metadataBase` (`layout.tsx`)   |

## Acessibilidade e performance

- **Imagens decorativas** (foto de fundo, ícone do Instagram) usam `alt=""`, e os overlays e a fita têm `aria-hidden="true"`, para o leitor de tela não ler enfeite.
- **Movimento reduzido:** quem ativa "reduzir movimento" no sistema não vê a animação de entrada, o letreiro nem o pulso do selo (`motion-reduce:animate-none`).
- **Foco visível:** logo e botão mostram um contorno verde-limão ao navegar com Tab.
- **Links externos** abrem em nova aba com `rel="noopener noreferrer"`.
- **Imagens otimizadas:** `next/image` gera versões redimensionadas e em formato moderno automaticamente. A foto de fundo e a logo têm `priority` porque aparecem na primeira tela.
- **Fontes servidas pelo próprio site** (sem requisição ao Google no navegador do visitante) e com `display: swap`.
- **`text-wrap: balance`** no título e subtítulo, para evitar uma palavra sozinha na última linha.

## Pendências conhecidas

- [ ] **Confirmar o domínio** em `metadataBase` (`layout.tsx`). Hoje o padrão é `https://pixelcode.com.br`.
- [ ] **Quebra de linha (CRLF x LF):** no Windows os arquivos ficam com CRLF e o Prettier do lint espera LF, então o `npm run build` local pode falhar no lint com `Delete ␍`. Para resolver, adicione `"endOfLine": "auto"` no `.prettierrc`.
- [ ] **`CountdownTimer.tsx` sem uso.** Se for usar: adicione `"use client"` no topo e troque a data calculada ("2 meses a partir de amanhã", que reinicia a cada visita) por uma data fixa.
- [ ] **`public/fundo.jpg` (10 MB) sem uso.** É a versão original da foto. Avaliar remover do repositório.
- [ ] **SVGs sem uso em `public/`:** `artificial-intelligence.svg`, `hero.svg`, `our-job.svg` e `services.svg` são ilustrações em azul e vinho que não combinam com a identidade atual. O `marca-dagua.svg` é o logo de outra marca (SENET.com), provavelmente sobra de outro projeto. Avaliar remover.
- [ ] **Portfólio:** preencher o conteúdo e remover o `noindex` (ver [Antes de lançar](#antes-de-lançar)). Confirmar também o nome em `profile.name`.
- [ ] **Nome no `package.json`** ainda é `bitib`.
