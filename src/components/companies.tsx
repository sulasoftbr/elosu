import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const benefits = [
  "Curadoria de currículos feita pela equipe ELOSU",
  "Consultoria em mediação intercultural para integrar equipes e reduzir conflitos",
  "Score de compatibilidade vaga × candidato",
  "Relatório ESG do piloto com métricas de contratação, retenção e diversidade",
  "Publicação ilimitada de vagas durante o piloto",
];

const pilot = [
  "Acesso ao banco de talentos curado pela ELOSU",
  "1 sessão de consultoria em mediação intercultural inclusa",
  "Relatório ESG do piloto com métricas de contratação, retenção e diversidade",
  "Publicação ilimitada de vagas durante o piloto",
];

export function Companies() {
  return (
    <section
      id="empresas"
      className="scroll-mt-20 bg-mata py-20 text-paper md:py-28"
    >
      <div className="container-page grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow !text-ipe">Para empresas com agenda ESG real</p>
          <h2 className="titulo mt-3 text-4xl sm:text-5xl">
            Para empresas que querem resultado, não só relatório.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            Acesse talentos plurais, reduza turnover e gere indicadores ESG reais
            com curadoria e acompanhamento humano.
          </p>
          <ul className="mt-10 border-t border-paper/20">
            {benefits.map((item) => (
              <li
                key={item}
                className="border-b border-paper/20 py-4 text-[17px] leading-snug font-medium"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div
          id="plano"
          className="scroll-mt-24 rounded-[2.5rem] bg-paper p-7 text-ink sm:p-10"
        >
          <h3 className="titulo text-3xl sm:text-4xl">
            Piloto gratuito para empresas pioneiras
          </h3>
          <p className="mt-4 leading-relaxed text-foreground-soft">
            Convidamos empresas a participar do piloto sem custo por tempo
            limitado. Em troca, pedimos feedback real e a possibilidade de
            contratação da consultoria em mediação intercultural ao final do
            período.
          </p>
          <ul className="mt-7 grid gap-3.5">
            {pilot.map((item) => (
              <li key={item} className="flex items-start gap-3 leading-snug font-medium">
                <Check
                  className="mt-0.5 size-5 shrink-0 text-esg-strong"
                  strokeWidth={3}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-foreground-soft">
            Sem cartão de crédito · Onboarding assistido · Cancela quando quiser
          </p>
          <div className="mt-6 grid gap-3">
            <Link href="/cadastro/empresa" className="btn btn-primary">
              Inscrever minha empresa no piloto gratuito
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            {/* shortcut: leva ao cadastro; trocar pelo link de agenda/WhatsApp quando existir */}
            <Link href="/cadastro/empresa" className="btn btn-secondary">
              Agendar consultoria de mediação intercultural
            </Link>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-foreground-soft">
            O Relatório ESG é entregue ao final do ciclo do piloto, com dados
            reais das contratações e da retenção.
          </p>
        </div>
      </div>
    </section>
  );
}
