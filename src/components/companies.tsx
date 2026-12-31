import Link from "next/link";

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
    <section id="empresas" className="faixa scroll-mt-16 bg-mata py-24 text-paper md:py-36">
      <div className="container-page">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <h2 className="titulo text-4xl md:text-6xl">
            Para empresas que querem resultado, não só relatório.
          </h2>
          <p className="text-lg leading-relaxed text-paper/80">
            Acesse talentos plurais, reduza turnover e gere indicadores ESG reais
            com curadoria e acompanhamento humano.
          </p>
        </div>

        <div className="mt-16 grid items-start gap-14 md:mt-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <ul className="space-y-7 text-xl leading-snug lg:pt-12">
            {benefits.map((item) => (
              <li key={item} className="text-pretty">
                {item}
              </li>
            ))}
          </ul>

          <div
            id="plano"
            className="scroll-mt-24 rounded-[2rem] bg-paper p-7 text-ink sm:p-12"
          >
            <h3 className="titulo text-3xl md:text-[2.75rem]">
              Piloto gratuito para empresas pioneiras
            </h3>
            <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-foreground-soft">
              Convidamos empresas a participar do piloto sem custo por tempo
              limitado. Em troca, pedimos feedback real e a possibilidade de
              contratação da consultoria em mediação intercultural ao final do
              período.
            </p>
            <ul className="mt-9 grid gap-x-10 gap-y-5 text-[17px] leading-snug sm:grid-cols-2">
              {pilot.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col items-start gap-3">
              <Link href="/cadastro/empresa" className="btn btn-primary">
                Inscrever minha empresa no piloto gratuito
              </Link>
              {/* shortcut: leva ao cadastro; trocar pelo link de agenda/WhatsApp quando existir */}
              <Link href="/cadastro/empresa" className="link py-3 font-medium">
                Agendar consultoria de mediação intercultural
              </Link>
            </div>
            <p className="mt-6 max-w-[36rem] text-[15px] leading-relaxed text-foreground-soft">
              Sem cartão de crédito. Onboarding assistido. Cancela quando quiser.
              O Relatório ESG é entregue ao final do ciclo do piloto, com dados
              reais das contratações e da retenção.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
