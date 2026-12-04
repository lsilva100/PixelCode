import Link from "next/link";
import type { Project } from "@/content/portfolio";

function StatusBadge({ status }: { status: Project["status"] }) {
  const done = status === "Concluído";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${
        done ? "border-white/20 text-white/70" : "border-brand/40 text-brand"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          done
            ? "bg-white/70"
            : "animate-pulse bg-brand motion-reduce:animate-none"
        }`}
      />
      {status}
    </span>
  );
}

function ProjectLink({ label, href }: { label: string; href: string }) {
  const className =
    "inline-flex items-center gap-1 text-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  // Links internos usam o <Link> do Next; externos abrem em nova aba
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {label} <span aria-hidden="true">→</span>
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, category, status, tags, year, links } = project;

  return (
    <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="flex items-center justify-between gap-3 font-pixel text-[11px] uppercase">
        <span className="text-white/50">
          {category}
          {year ? ` · ${year}` : ""}
        </span>
        <StatusBadge status={status} />
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-tight sm:text-2xl">
        {title}
      </h3>
      <p className="mt-2 text-white/70">{description}</p>

      {tags.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tecnologias">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/70"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      {links && links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
          {links.map((link) => (
            <ProjectLink key={link.href} {...link} />
          ))}
        </div>
      )}
    </article>
  );
}

/** Espaço reservado para um projeto que ainda vai entrar */
export function ProjectSlot() {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 p-6 text-center">
      <span aria-hidden="true" className="stripes h-2 w-20 rounded-full" />
      <p className="mt-5 font-pixel text-xs uppercase tracking-widest text-white/60">
        Próximo projeto
      </p>
      <p className="mt-2 text-sm text-white/40">
        Em construção. Volta daqui a pouco.
      </p>
    </div>
  );
}
