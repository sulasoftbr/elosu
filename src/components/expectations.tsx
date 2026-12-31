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
    <section id="expectativas" className="scroll-mt-16 py-24 md:py-36">
      <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <h2 className="titulo text-4xl md:text-6xl">O que esperamos do piloto</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-foreground-soft">
            Os depoimentos e o Relatório ESG serão publicados ao final do
            primeiro ciclo do piloto.
          </p>
        </div>

        <dl className="space-y-12 lg:pt-2">
          {expectativas.map((item) => (
            <div key={item.title}>
              <dt className="text-foreground-soft">{item.title}</dt>
              <dd className="mt-2 text-2xl leading-snug tracking-[-0.02em] text-pretty md:text-[1.75rem]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
