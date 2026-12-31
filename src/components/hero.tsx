import Link from "next/link";
import { Elos } from "./elos";

const trust = [
  "Cadastro gratuito e multilíngue para talentos",
  "Piloto gratuito para empresas pioneiras",
  "Relatório ESG do piloto",
  "Consultoria em mediação intercultural",
];

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-x-clip pt-20 lg:pt-0">
      <Elos className="pointer-events-none -mt-14 -mr-24 -mb-12 ml-auto w-[116vw] max-w-[34rem] lg:absolute lg:top-[min(50svh,29rem)] lg:right-[max(-9rem,calc(50vw-52rem))] lg:m-0 lg:w-[min(68vw,62rem)] lg:max-w-none lg:-translate-y-[47%]" />

      <div className="container-page relative flex flex-col justify-center lg:min-h-[min(100svh,58rem)] lg:pt-28 lg:pb-16">
        <h1 className="titulo max-w-[12ch] text-[clamp(2.75rem,5.7vw,5.25rem)] !leading-[0.98] sm:max-w-[13ch]">
          Conectando talentos plurais a empresas que querem resultado real.
        </h1>
        <p className="mt-7 max-w-[33rem] text-lg leading-relaxed text-foreground-soft">
          O Elosu conecta talentos com vivência migratória a empresas no Rio
          Grande do Sul. Fazemos curadoria de currículos, matching por
          competências reais e mediação intercultural para reduzir turnover e
          gerar indicadores ESG verificáveis.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/cadastro/migrante" className="btn btn-primary">
            Cadastrar gratuitamente
          </Link>
          <Link href="/cadastro/empresa" className="link py-3 font-medium">
            Sou empresa
          </Link>
        </div>
      </div>

      <div className="container-page mt-16 lg:mt-0">
        <p className="font-medium">
          Empresa de tecnologia e consultoria, edição 2026
        </p>
        <ul className="mt-4 grid gap-x-8 gap-y-2 text-foreground-soft sm:grid-cols-2 lg:grid-cols-4">
          {trust.map((item) => (
            <li key={item} className="max-w-[17rem] leading-snug">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
