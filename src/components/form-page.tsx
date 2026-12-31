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
      <main className="grid flex-1 pt-16 md:pt-20 lg:grid-cols-[2fr_3fr]">
        <div className={fundo}>
          <div className="margem-esq! px-5 py-12 sm:px-8 lg:sticky lg:top-20 lg:py-20">
            <h1 className="titulo text-4xl md:text-6xl">{titulo}</h1>
            <div className="mt-6 max-w-md text-lg leading-relaxed">{descricao}</div>
          </div>
        </div>
        <div className="px-5 py-12 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:px-20 lg:py-20">
          <div className="max-w-2xl">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
