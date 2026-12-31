import type { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";

export function FormPage({
  titulo,
  descricao,
  fundo,
  children,
}: {
  titulo: string;
  descricao: ReactNode;
  fundo: string;
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className={`flex-1 pt-28 pb-20 md:pt-36 md:pb-28 ${fundo}`}>
        <div className="container-page grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-32">
            <h1 className="titulo text-4xl sm:text-5xl">{titulo}</h1>
            <div className="mt-5 max-w-md text-lg leading-relaxed">{descricao}</div>
          </div>
          <div className="w-full max-w-2xl rounded-[2rem] bg-paper p-6 text-ink sm:p-10">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
