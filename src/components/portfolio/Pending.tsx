const isDev = process.env.NODE_ENV === "development";

type PendingProps = {
  /** O que falta preencher em src/content/portfolio.ts */
  hint: string;
  className?: string;
};

/**
 * Marca um conteúdo que ainda não foi preenchido.
 * - No `npm run dev`: caixa tracejada dizendo o que preencher.
 * - No site publicado: selo discreto de "Em breve".
 */
export function Pending({ hint, className = "" }: PendingProps) {
  if (isDev) {
    return (
      <div
        className={`rounded-xl border-2 border-dashed border-brand/40 bg-brand/5 px-4 py-3 font-pixel text-xs uppercase leading-relaxed text-brand/80 ${className}`}
      >
        ✎ Preencher em src/content/portfolio.ts → {hint}
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 font-pixel text-xs uppercase text-white/50 ${className}`}
    >
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand motion-reduce:animate-none" />
      Em breve
    </span>
  );
}

/** Só renderiza no `npm run dev` (para avisos que não fazem sentido no ar) */
export function DevOnly({ children }: { children: React.ReactNode }) {
  return isDev ? <>{children}</> : null;
}
