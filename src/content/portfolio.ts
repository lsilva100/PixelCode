/**
 * Conteúdo do portfólio (/portfolio).
 *
 * Tudo que aparece na página sai deste arquivo: para atualizar o site,
 * normalmente basta editar aqui.
 *
 * Campos vazios ("" ou []) aparecem como uma caixa tracejada com dica
 * no `npm run dev` e como "Em breve" (ou somem) no site publicado.
 */

export type ProjectCategory = "Faculdade" | "Pessoal";
export type ProjectStatus = "Em andamento" | "Concluído";

export type Project = {
  title: string;
  description: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Tecnologias usadas, ex.: ["React", "Node.js"] */
  tags: string[];
  /** Ano ou período, ex.: "2025" ou "2025.2" */
  year?: string;
  /** Links do projeto (repositório, site no ar, Figma...) */
  links?: { label: string; href: string }[];
};

export type JourneyItem = {
  /** Ex.: "2023", "2024 – hoje" */
  period: string;
  title: string;
  /** Instituição, empresa ou contexto */
  place?: string;
  description: string;
};

export const profile = {
  // TODO: confirmar como você quer aparecer (tirei do nome do usuário do Windows)
  name: "Lucas Silva",
  firstName: "Lucas",
  /** Linha curta abaixo do nome. Ex.: "Estudante de Ciência da Computação na UFXX" */
  role: "",
  headline: "Projetos da faculdade, projetos pessoais e a jornada até aqui.",
  /** 1 a 3 parágrafos sobre você: o que estuda, o que gosta de construir, o que busca */
  bio: [] as string[],
  /** Ferramentas que você usa (estas são as do próprio site) */
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  /** Aparece no bloco de código do topo */
  currentlyBuilding: "PixelCode",
};

export const contacts = {
  /** Ex.: "voce@email.com" */
  email: "",
  /** Só números, com DDI e DDD. Ex.: "5511999999999" */
  whatsapp: "",
  /** Mensagem que já vem escrita quando a pessoa abre o WhatsApp */
  whatsappMessage: "Oi, Lucas! Vi seu portfólio e queria conversar.",
  instagram: {
    url: "https://www.instagram.com/pixelcode.com.br/",
    handle: "@pixelcode.com.br",
  },
};

/**
 * Projetos. Os que estiverem aqui aparecem primeiro; o restante da grade
 * é completado com espaços reservados até chegar em PROJECT_SLOTS_MIN.
 *
 * Modelo para copiar:
 * {
 *   title: "Nome do projeto",
 *   description: "O problema que resolve e o que você fez, em 1 ou 2 frases.",
 *   category: "Faculdade",
 *   status: "Em andamento",
 *   tags: ["React", "Firebase"],
 *   year: "2025",
 *   links: [
 *     { label: "Repositório", href: "https://github.com/..." },
 *     { label: "Ver online", href: "https://..." },
 *   ],
 * },
 */
export const projects: Project[] = [
  {
    title: "PixelCode",
    description:
      'Meu site pessoal: começou como landing page de "em obras" e agora está ganhando este portfólio.',
    category: "Pessoal",
    status: "Em andamento",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [{ label: "Ver a home", href: "/" }],
  },
];

export const PROJECT_SLOTS_MIN = 3;

/**
 * Trajetória, da mais antiga para a mais recente.
 *
 * Modelo para copiar:
 * {
 *   period: "2024",
 *   title: "Início da faculdade",
 *   place: "Curso de ... na ...",
 *   description: "O que mudou, o que você aprendeu, o que te marcou.",
 * },
 */
export const journey: JourneyItem[] = [];
