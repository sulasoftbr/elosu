import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Cadastro",
  description:
    "Crie sua conta no Elosu como talento ou como empresa e comece a conectar talentos a oportunidades.",
};

const opcoes = [
  {
    tipo: "migrante" as const,
    titulo: "Sou talento",
    descricao:
      "Monte seu perfil profissional, envie seu currículo e receba vagas compatíveis com sua experiência. É gratuito.",
    href: "/cadastro/migrante",
    cor: "bg-ipe",
  },
  {
    tipo: "empresa" as const,
    titulo: "Sou empresa",
    descricao:
      "Acesse talentos pré-qualificados, publique vagas e receba o Relatório ESG do piloto.",
    href: "/cadastro/empresa",
    cor: "bg-mata text-paper",
  },
];

export default function CadastroPage() {
  return (
    <>
      <Navbar />
      <main className="container-page flex-1 pt-28 pb-20 md:pt-36 md:pb-28">
        <h1 className="titulo text-4xl sm:text-5xl">Como você quer se cadastrar?</h1>
        <p className="mt-4 text-lg text-foreground-soft">
          Escolha o tipo de conta para começar. É rápido e gratuito.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {opcoes.map(({ tipo, titulo, descricao, href, cor }) => (
            <Link
              key={tipo}
              href={href}
              className={`group flex min-h-72 flex-col rounded-[2.5rem] p-8 sm:p-10 ${cor}`}
            >
              <h2 className="font-display text-4xl font-bold">{titulo}</h2>
              <p className="mt-4 mb-8 max-w-md text-lg leading-relaxed">
                {descricao}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 text-lg font-semibold underline-offset-4 group-hover:underline">
                Continuar
                <ArrowRight className="size-5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-foreground-soft">
          Já tem conta?{" "}
          <Link
            href="/entrar"
            className="font-semibold text-esg-text underline underline-offset-4"
          >
            Entrar
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
