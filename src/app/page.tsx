'use client';

import Image from "next/image";
import Link from "next/link";
import ProjectsGallery from "../../components/ProjectGallery";
import Toggle from "../../components/Toggle";
import { getAuthorByName, getPortfolioByAuthor } from "../../domain/portfolio/portfolioRepository";
import React, { useState } from "react";
import VariantButton from "../../components/variantButton";


export default function Home() {
  type ToggleProps = {
  enabled: boolean;
  onToggle: (value: boolean) => void;
  };

  const [isMatheus, setIsMatheus] = useState(true);

  const authorName = isMatheus ? "Lucas das Neves Matheus" : "Lucas Silva";
  const author = {
    name: authorName,
    about: getAuthorByName(authorName),
    projects: getPortfolioByAuthor(authorName)
  };

  return (

    // BACKGROUND GRADIENT --- Função de background dinamico baseado no Toggle.
    <main className={`w-full min-h-screen transition-all duration-500 ${
    isMatheus
      ? "bg-gradient-to-br from-black via-zinc-950 to-zinc-900"
      : "bg-gradient-to-br from-black via-zinc-950 to-zinc-900"
  }`}>


    
     <header className="relative z-10 flex w-full items-center justify-between border-b border-zinc-800 py-6 px-8">
        <div className="flex-shrink-0">
          <Image
            className="" 
            src="/header/transp-white.png" 
            alt="Pixel Logo" 
            width={90} 
            height={30} 
            priority 
          />
        </div>

        <nav className="flex space-x-6">
          <Link href="#about" className="text-white hover:text-gray-300">ABOUT US</Link>
          <Link href="#projects" className="text-white hover:text-gray-300">PROJECTS</Link>
          <Link href="#contact" className="text-white hover:text-gray-300">CONTACT</Link>
        </nav>

        <div className="flex items-center gap-4 rounded-full border border-zinc-700 px-5 py-3 text-sm text-white">
            <span>
              <VariantButton theme="green" active={!isMatheus} onClick={() => setIsMatheus(false)}>
                  LSILVA
              </VariantButton>
            </span>

            <Toggle enabled={isMatheus} onToggle={setIsMatheus} />

            <span>
              <VariantButton theme="blue" active={isMatheus} onClick={() => setIsMatheus(true)}>
                LMATEUS
              </VariantButton>
            </span>
        </div>
      </header>

  <section id="about" className="w-full border-zinc-800 px-6  text-white">
  <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[320px_1fr] itens-start">
    
    {/* FOTO / LADO ESQUERDO */}
    <div className="flex justify-center lg:justify-start">
      <div className="relative">
        <div className="absolute inset-12 rounded-3xl bg-blue-400/20 blur-3xl" />

        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={author.about.image}
            alt={author.about.name}
            className="h-[290px] w-[310px] object-cover rounded-2xl"
          />
        </div>
      </div>
    </div>

    {/* TEXTO / LADO DIREITO */}
    <div className="">
      <p className="mb-2 text-sm uppercase tracking-[0.3em] text-zinc-500">
        Sobre
      </p>

      <h2 className="mb-2 text-3xl font-bold leading-tight">
        {author.about.name}
      </h2>

      <p className={`mb-6 text-xl font-medium ${
        isMatheus ? "text-blue-400" : "text-green-400"
        }`}
          >
        {author.about.title}
      </p>

      <p className="mb-6 max-w-xl text-base leading-relaxed text-zinc-300">
        {author.about.description}
      </p>

      <p className="max-w-1xl text-sm leading-8 text-zinc-400">
        {author.about.bio}
      </p>

      {/* TAGS */}
      <div className="mt-8 flex flex-wrap gap-3">
        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300">
          Next.js
        </span>

        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300">
          UI Design
        </span>

        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300">
          Front-End
        </span>

        <span className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300">
          Creative Dev
        </span>
      </div>
    </div>
  </div>
</section>

       <div className="text-white w-full px-16 py-10">
        <div className=" flex flex-col gap-4 mb-4 ">
          <h1 className="text-4xl font-bold text-white">Projetos</h1>
          <p className="text-lg opacity-90">Uma seleção de trabalhos que unem lógica, design e desenvolvimento</p>
        </div>
        <div >
          <ProjectsGallery key={author.name} portfolio={author.projects}/>
        </div>
      </div>


      <footer className="text-white w-full p-6">
      <p className="text-center opacity-70">© 2026 LSILVA & LNEVES. Todos os direitos reservados.</p>
    </footer>
    </main>
  );
}

