const expectativas = [
  {
    title: "Empresas",
    cor: "border-esg-strong",
    description:
      "Reduzir em até 40% o tempo de triagem, aumentar a retenção com mediação intercultural e receber Relatório ESG com dados reais do ciclo.",
  },
  {
    title: "Talentos",
    cor: "border-ipe",
    description:
      "Acessar vagas compatíveis com sua capacidade real, sem ficar presos ao subemprego.",
  },
  {
    title: "Parceiros institucionais",
    cor: "border-ink",
    description:
      "Ampliar o alcance da divulgação e gerar dados confiáveis sobre inclusão produtiva.",
  },
];

export function Expectations() {
  return (
    <section id="expectativas" className="scroll-mt-20 py-20 md:py-28">
      <div className="container-page">
        <h2 className="titulo text-4xl sm:text-5xl">O que esperamos do piloto</h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {expectativas.map((item) => (
            <article key={item.title} className={`border-t-[6px] pt-5 ${item.cor}`}>
              <h3 className="font-display text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-foreground-soft">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-12 text-foreground-soft">
          Os depoimentos e o Relatório ESG serão publicados ao final do primeiro
          ciclo do piloto.
        </p>
      </div>
    </section>
  );
}
