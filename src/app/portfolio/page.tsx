import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  PROJECT_SLOTS_MIN,
  journey,
  profile,
  projects,
} from "@/content/portfolio";
import { ContactLinks } from "@/components/portfolio/Contact";
import { DevOnly, Pending } from "@/components/portfolio/Pending";
import { ProjectCard, ProjectSlot } from "@/components/portfolio/ProjectCard";
import { Section } from "@/components/portfolio/Section";
import { Timeline } from "@/components/portfolio/Timeline";

export const metadata: Metadata = {
  title: `Portfólio | ${profile.name}`,
  description: `Projetos da faculdade, projetos pessoais e a trajetória de ${profile.name}.`,
  // TODO: remover quando o portfólio for lançado (por enquanto fora do Google)
  robots: { index: false, follow: false },
};

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#projetos", label: "Projetos" },
  { href: "#trajetoria", label: "Trajetória" },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3 sm:px-10">
        <Link
          href="/"
          aria-label="PixelCode, página inicial"
          className="rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Image
            src="/logo-pixel.svg"
            alt="PixelCode"
            width={320}
            height={174}
            priority
            className="h-auto w-24"
          />
        </Link>

        <nav aria-label="Seções do portfólio">
          <ul className="flex items-center gap-1 sm:gap-2">
            {NAV.map((item) => (
              <li key={item.href} className="hidden sm:block">
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contato" className="btn-primary px-5 py-2 text-sm">
                Contato
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

/** Cartão de "código" do topo: só decoração, o conteúdo se repete na seção Sobre */
function CodeCard() {
  const variable = profile.firstName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z]/g, "");

  return (
    <div
      aria-hidden="true"
      className="animate-fade-up overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/50 backdrop-blur-sm [animation-delay:360ms] motion-reduce:animate-none"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-white/20" />
        <span className="h-3 w-3 rounded-full bg-white/20" />
        <span className="h-3 w-3 rounded-full bg-white/20" />
        <span className="ml-3 font-pixel text-xs text-white/40">
          sobre-mim.ts
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 sm:p-6 sm:text-[15px]">
        <code>
          <span className="text-white/40">const</span> {variable}{" "}
          <span className="text-white/40">=</span> {"{"}
          {"\n"}
          {"  "}
          <span className="text-white/60">stack</span>: [{"\n"}
          {profile.stack.map((item) => (
            <span key={item}>
              {"    "}
              <span className="text-brand">&quot;{item}&quot;</span>,{"\n"}
            </span>
          ))}
          {"  "}],{"\n"}
          {"  "}
          <span className="text-white/60">construindo</span>:{" "}
          <span className="text-brand">
            &quot;{profile.currentlyBuilding}&quot;
          </span>
          ,{"\n"}
          {"  "}
          <span className="text-white/60">status</span>:{" "}
          <span className="text-brand">&quot;portfólio em obras 🚧&quot;</span>,
          {"\n"}
          {"}"};
        </code>
      </pre>
    </div>
  );
}

export default function PortfolioPage() {
  const slots = Math.max(0, PROJECT_SLOTS_MIN - projects.length);
  const year = new Date().getFullYear();

  return (
    <>
      <Header />

      <main id="topo">
        {/* Hero */}
        <section className="relative isolate overflow-hidden py-0 sm:py-0">
          <div
            aria-hidden="true"
            className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_30%_0%,black,transparent)]"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-4 pt-16 sm:px-10 sm:pb-8 sm:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
            <div>
              <span className="badge animate-fade-up motion-reduce:animate-none">
                <span className="h-2 w-2 animate-pulse rounded-full bg-brand motion-reduce:animate-none" />
                Portfólio
              </span>

              <h1 className="mt-6 animate-fade-up text-5xl leading-[1.05] [animation-delay:120ms] [text-wrap:balance] motion-reduce:animate-none sm:text-7xl">
                Oi, eu sou o{" "}
                <span className="text-brand">{profile.firstName}</span>.
              </h1>

              <div className="mt-5 animate-fade-up [animation-delay:180ms] motion-reduce:animate-none">
                {profile.role ? (
                  <p className="font-pixel text-sm uppercase tracking-wide text-white/60">
                    {profile.role}
                  </p>
                ) : (
                  // No ar, sem role definido, não mostra nada aqui
                  <DevOnly>
                    <Pending hint="profile.role (sua linha de apresentação)" />
                  </DevOnly>
                )}
              </div>

              <p className="mt-6 max-w-xl animate-fade-up text-lg text-white/70 [text-wrap:balance] [animation-delay:240ms] motion-reduce:animate-none sm:text-xl">
                {profile.headline}
              </p>

              <div className="mt-10 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms] motion-reduce:animate-none">
                <a href="#projetos" className="btn-primary">
                  Ver projetos <span aria-hidden="true">↓</span>
                </a>
                <a href="#contato" className="btn-ghost">
                  Fale comigo
                </a>
              </div>
            </div>

            <CodeCard />
          </div>
        </section>

        {/* 01 · Sobre */}
        <Section id="sobre" number="01" title="Sobre">
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-5 text-lg text-white/75">
              {profile.bio.length > 0 ? (
                profile.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))
              ) : (
                <Pending hint="profile.bio (1 a 3 parágrafos sobre você)" />
              )}
            </div>

            <div>
              <h3 className="font-pixel text-xs uppercase tracking-widest text-white/50">
                Ferramentas
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* 02 · Projetos */}
        <Section
          id="projetos"
          number="02"
          title="Projetos"
          className="border-t border-white/5"
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
            {Array.from({ length: slots }).map((_, i) => (
              <ProjectSlot key={`slot-${i}`} />
            ))}
          </div>
        </Section>

        {/* 03 · Trajetória */}
        <Section
          id="trajetoria"
          number="03"
          title="Trajetória"
          className="border-t border-white/5"
        >
          {journey.length > 0 ? (
            <Timeline items={journey} />
          ) : (
            <Pending hint="journey (faculdade, cursos, primeiros projetos, viradas de chave)" />
          )}
        </Section>

        {/* 04 · Contato */}
        <section
          id="contato"
          aria-labelledby="contato-titulo"
          className="scroll-mt-16 px-6 pb-20 pt-4 sm:px-10 sm:pb-28 sm:pt-4"
        >
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-brand p-8 text-ink sm:p-14">
            <span
              aria-hidden="true"
              className="stripes absolute inset-x-0 top-0 h-2"
            />
            <p className="font-pixel text-sm">04</p>
            <h2
              id="contato-titulo"
              className="mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl"
            >
              Bora conversar?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-ink/75">
              Quer falar sobre algum projeto, trocar uma ideia ou só dar um oi?
              Escolhe o canal.
            </p>
            <div className="mt-10">
              <ContactLinks />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p>
            © {year} {profile.name} ·{" "}
            <Link href="/" className="font-pixel hover:text-brand">
              PixelCode
            </Link>
          </p>
          <a href="#topo" className="hover:text-brand">
            Voltar ao topo <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
