import type { JourneyItem } from "@/content/portfolio";

/** Linha do tempo vertical; o marcador quadrado é o "pixel" */
export function Timeline({ items }: { items: JourneyItem[] }) {
  return (
    <ol className="relative ml-1.5 border-l border-white/20">
      {items.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          className="relative pb-12 pl-8 last:pb-0"
        >
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-1 h-3 w-3 bg-brand ring-4 ring-ink"
          />
          <p className="font-pixel text-xs uppercase text-brand">
            {item.period}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
            {item.title}
          </h3>
          {item.place && (
            <p className="mt-1 text-sm text-white/50">{item.place}</p>
          )}
          <p className="mt-3 max-w-2xl text-white/70">{item.description}</p>
        </li>
      ))}
    </ol>
  );
}
