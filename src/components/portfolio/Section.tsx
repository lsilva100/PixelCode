type SectionProps = {
  id: string;
  /** Numeração exibida em fonte pixel, ex.: "01" */
  number: string;
  title: string;
  children: React.ReactNode;
  className?: string;
};

/** Seção padrão do portfólio: número + título + linha, e o conteúdo abaixo */
export function Section({
  id,
  number,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={`scroll-mt-16 py-20 sm:py-28 ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mb-10 flex items-center gap-4 sm:mb-14">
          <span className="font-pixel text-sm text-brand">{number}</span>
          <h2
            id={`${id}-titulo`}
            className="text-3xl font-bold tracking-tight sm:text-5xl"
          >
            {title}
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
        </div>
        {children}
      </div>
    </section>
  );
}
