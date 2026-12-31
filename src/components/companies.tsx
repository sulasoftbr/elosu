import Link from "next/link";
import { ArrowRight, Building2, Check } from "lucide-react";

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

function Lista({ itens }: { itens: string[] }) {
  return (
    <ul className="mt-8 grid gap-3.5">
      {itens.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-esg-soft text-esg-text">
            <Check className="size-3.5" strokeWidth={3} aria-hidden />
          </span>
          <span className="text-[15px] leading-snug font-semibold">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Companies() {
  return (
    <section id="empresas" className="scroll-mt-24 py-20 md:py-28">
      <div className="container-page grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow">
            <Building2 className="size-4 text-esg-strong" aria-hidden />
            Para empresas com agenda ESG real
          </p>
          <h2 className="mt-5 text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[2.6rem]">
            Para empresas que querem resultado, não só relatório.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground-soft">
            Acesse talentos plurais, reduza turnover e gere indicadores ESG reais
            com curadoria e acompanhamento humano.
          </p>
          <Lista itens={benefits} />
        </div>

        <div id="plano" className="card scroll-mt-28 p-7 shadow-lift sm:p-8">
          <h3 className="text-2xl font-extrabold tracking-[-0.02em]">
            Piloto gratuito para empresas pioneiras
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground-soft">
            Convidamos empresas a participar do piloto sem custo por tempo
            limitado. Em troca, pedimos feedback real e a possibilidade de
            contratação da consultoria em mediação intercultural ao final do
            período.
          </p>
          <Lista itens={pilot} />
          <p className="mt-6 text-xs font-semibold text-foreground-soft">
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
