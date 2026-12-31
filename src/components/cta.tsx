import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Cta() {
  return (
    <section id="cadastro" className="scroll-mt-20 pb-20 md:pb-28">
      <div className="container-page">
        <h2 className="titulo max-w-3xl text-4xl sm:text-5xl">
          Pronto para conectar talento plural e resultado real?
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col items-start rounded-[2.5rem] bg-ipe p-8 sm:p-10">
            <h3 className="font-display text-3xl font-bold">Para talentos</h3>
            <p className="mt-3 mb-8 max-w-md text-lg leading-relaxed">
              Crie seu perfil gratuitamente na plataforma, com suporte em 5
              idiomas.
            </p>
            <Link href="/cadastro/migrante" className="btn btn-primary mt-auto">
              Sou talento · criar perfil
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="flex flex-col items-start rounded-[2.5rem] bg-mata p-8 text-paper sm:p-10">
            <h3 className="font-display text-3xl font-bold">Para empresas</h3>
            <p className="mt-3 mb-8 max-w-md text-lg leading-relaxed text-paper/85">
              Inscreva-se no piloto gratuito, receba o Relatório ESG do ciclo e
              agende sua consultoria em mediação intercultural.
            </p>
            <Link href="/cadastro/empresa" className="btn btn-ipe mt-auto">
              Sou empresa · piloto gratuito
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        <p className="mt-6 text-[15px] leading-relaxed text-foreground-soft">
          Cadastro gratuito e multilíngue · Piloto gratuito para empresas ·
          Relatório ESG do piloto · Consultoria em mediação intercultural
        </p>
      </div>
    </section>
  );
}
