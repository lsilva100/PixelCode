import Image from "next/image";
import Link from "next/link";

const INSTAGRAM_URL = "https://www.instagram.com/pixelcode.com.br/";
const INSTAGRAM_HANDLE = "@pixelcode.com.br";
const TAPE_TEXT = ["Em construção", "Pixel Code", "Em breve"];

// Um "bloco" da fita; repetido para preencher telas largas
function TapeGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 4 }).flatMap((_, i) =>
        TAPE_TEXT.map((text) => (
          <span key={`${i}-${text}`} className="flex items-center">
            <span className="px-5">{text}</span>
            <span aria-hidden="true">✦</span>
          </span>
        )),
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Imagem de fundo (decorativa) */}
      <Image
        src="/fundo-edit.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[30%_center] sm:object-center"
      />

      {/* Overlay escuro: dá contraste para o texto sem esconder a foto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/75 via-ink/40 to-ink/90"
      />
      {/* Escurece o centro, onde fica o texto */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(11,11,12,0.7)_0%,transparent_65%)]"
      />

      <header className="flex items-center px-6 pt-6 sm:px-10 sm:pt-8">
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
            className="h-auto w-36 sm:w-44"
          />
        </Link>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-10 text-center">
        <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-brand/40 bg-ink/60 px-4 py-1.5 font-pixel text-xs uppercase tracking-widest text-brand backdrop-blur-sm motion-reduce:animate-none sm:text-sm">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand motion-reduce:animate-none" />
          Em construção
        </span>

        <h1 className="mt-6 animate-fade-up text-6xl leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] [animation-delay:120ms] [text-wrap:balance] motion-reduce:animate-none sm:text-8xl">
          Site em <span className="text-brand">obras</span>.
        </h1>

        <p className="mt-6 max-w-md animate-fade-up text-lg text-white/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] [text-wrap:balance] [animation-delay:240ms] motion-reduce:animate-none sm:text-xl">
          Enquanto a gente constrói, acompanha os bastidores no Instagram.
        </p>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-instagram mt-10 animate-fade-up [animation-delay:360ms] motion-reduce:animate-none"
        >
          <Image
            src="/instagram.svg"
            alt=""
            width={28}
            height={28}
            className="rounded-lg ring-2 ring-white/70"
          />
          Siga no Instagram
        </a>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 animate-fade-up font-pixel text-sm text-white/60 transition-colors [animation-delay:480ms] hover:text-brand motion-reduce:animate-none"
        >
          {INSTAGRAM_HANDLE}
        </a>
      </section>

      {/* Fita de obra animada (reaproveita o .marquee que já existia) */}
      <div
        aria-hidden="true"
        className="tape -ml-[5vw] mb-10 w-[110vw] -rotate-2 shadow-2xl shadow-black/60"
      >
        <div className="marquee">
          <div className="marquee__track">
            <TapeGroup />
            <TapeGroup />
          </div>
        </div>
      </div>
    </main>
  );
}
