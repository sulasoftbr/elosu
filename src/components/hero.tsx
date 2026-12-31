import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const trust = [
  "Cadastro gratuito e multilíngue para talentos",
  "Piloto gratuito para empresas pioneiras",
  "Relatório ESG do piloto",
  "Consultoria em mediação intercultural",
];

const skills = [
  { label: "Análise de dados", value: 92 },
  { label: "Português (B2)", value: 84 },
  { label: "Liderança de equipe", value: 76 },
];

// Dos eslabones enganchados: arriba el talento, abajo sus competencias, y el match en el cruce.
function MatchElo() {
  return (
    <figure className="relative isolate mx-auto w-full max-w-[34rem]">
      <div className="relative left-0 h-80 sm:h-72 w-[86%] animate-elo-a rounded-[3.5rem] border-[14px] border-ipe px-6 pt-6 sm:px-8">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ipe-soft font-display text-xl font-bold">
            ML
          </span>
          <div>
            <p className="font-display text-2xl leading-tight font-bold">
              Marie L.
            </p>
            <p className="text-sm leading-snug text-foreground-soft">
              Analista de dados · Porto Alegre, RS
            </p>
          </div>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {["Francês", "Português", "Inglês", "Crioulo"].map((lang) => (
            <li
              key={lang}
              className="rounded-full bg-ipe-soft px-3 py-1 text-sm font-semibold"
            >
              {lang}
            </li>
          ))}
        </ul>
        {/* Repite el tramo amarillo por encima del verde en uno de los dos cruces */}
        <span
          aria-hidden
          className="absolute -right-[14px] bottom-[4.25rem] z-20 h-12 w-[14px] bg-ipe"
        />
      </div>

      <div className="relative right-0 z-10 -mt-28 ml-auto w-[86%] animate-elo-b rounded-[3.5rem] border-[14px] border-esg-strong px-6 pb-7 sm:px-8">
        <p className="flex h-[5.25rem] items-center gap-3">
          <span className="font-display text-5xl leading-none font-bold tracking-[-0.02em]">
            96%
          </span>
          <span className="text-sm leading-tight font-semibold">
            Match
            <br />
            inteligente
          </span>
        </p>
        <dl className="mt-7 space-y-4">
          {skills.map((skill) => (
            <div key={skill.label}>
              <div className="flex items-center justify-between text-[15px] font-semibold">
                <dt>{skill.label}</dt>
                <dd>{skill.value}%</dd>
              </div>
              <div
                aria-hidden
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2"
              >
                <div
                  className="h-full rounded-full bg-esg-strong"
                  style={{ width: `${skill.value}%` }}
                />
              </div>
            </div>
          ))}
        </dl>
        <a
          href="#como-funciona"
          className="mt-6 inline-flex items-center gap-1.5 py-1 text-[15px] font-semibold text-esg-text underline underline-offset-4"
        >
          Conhecer a curadoria
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>

      <figcaption className="mt-4 text-right text-sm text-foreground-soft">
        Prévia da plataforma: matching por competências
      </figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="overflow-x-clip pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <p className="eyebrow">
            Empresa de tecnologia e consultoria · Edição 2026
          </p>
          <h1 className="titulo mt-5 text-[2.625rem] !text-pretty sm:text-6xl">
            Conectando talentos plurais a empresas que querem resultado real.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground-soft">
            O Elosu conecta talentos com vivência migratória a empresas no Rio
            Grande do Sul. Fazemos curadoria de currículos, matching por
            competências reais e mediação intercultural para reduzir turnover e
            gerar indicadores ESG verificáveis.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/cadastro/migrante" className="btn btn-ipe">
              Cadastrar gratuitamente
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/cadastro/empresa" className="btn btn-primary">
              Sou empresa
            </Link>
          </div>

          <ul className="mt-9 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {trust.map((item) => (
              <li key={item} className="flex items-start gap-2 text-[15px] leading-snug">
                <Check
                  className="mt-0.5 size-4 shrink-0 text-esg-strong"
                  strokeWidth={3}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <MatchElo />
      </div>
    </section>
  );
}
