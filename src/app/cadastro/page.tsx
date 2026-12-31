import type { Metadata } from "next";
import Link from "next/link";
import { Lados } from "@/components/lados";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Cadastro",
  description:
    "Crie sua conta no Elosu como talento ou como empresa e comece a conectar talentos a oportunidades.",
};

export default function CadastroPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-28 md:pt-36">
        <div className="container-page pb-12">
          <h1 className="titulo text-4xl md:text-6xl">Como você quer se cadastrar?</h1>
          <p className="mt-5 text-lg text-foreground-soft">
            É rápido e gratuito. Já tem conta?{" "}
            <Link href="/entrar" className="link font-medium text-ink">
              Entrar
            </Link>
          </p>
        </div>
        <Lados
          lados={[
            {
              titulo: "Sou talento",
              texto:
                "Monte seu perfil profissional, envie seu currículo e receba vagas compatíveis com sua experiência.",
              acao: "Criar meu perfil",
              href: "/cadastro/migrante",
            },
            {
              titulo: "Sou empresa",
              texto:
                "Acesse talentos pré-qualificados, publique vagas e receba o Relatório ESG do piloto.",
              acao: "Cadastrar minha empresa",
              href: "/cadastro/empresa",
            },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}
