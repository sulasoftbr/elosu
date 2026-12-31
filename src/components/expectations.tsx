const expectativas = [
  {
    title: "Empresas",
    description:
      "Reduzir em até 40% o tempo de triagem, aumentar a retenção com mediação intercultural e receber Relatório ESG com dados reais do ciclo.",
  },
  {
    title: "Talentos",
    description:
      "Acessar vagas compatíveis com sua capacidade real, sem ficar presos ao subemprego.",
  },
  {
    title: "Parceiros institucionais",
    description:
      "Ampliar o alcance da divulgação e gerar dados confiáveis sobre inclusão produtiva.",
  },
];

export function Expectations() {
  return (
    <section id="expectativas" className="scroll-mt-24 bg-surface py-20 md:py-28">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl leading-[1.1] font-extrabold tracking-[-0.03em] text-balance sm:text-4xl lg:text-[2.6rem]">
          O que esperamos do piloto
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {expectativas.map((item) => (
            <article key={item.title} className="card p-7">
              <h3 className="text-xl font-extrabold tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground-soft">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm font-semibold text-foreground-soft">
          Os depoimentos e o Relatório ESG serão publicados ao final do primeiro
          ciclo do piloto.
        </p>
      </div>
    </section>
  );
}
