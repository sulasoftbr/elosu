// La barra pasa de amarillo (talento) a verde (empresa); la curadoria tiene ambos.
const steps = [
  {
    number: "01",
    cor: "bg-ipe",
    title: "Cadastro multilíngue no ELOSU",
    description:
      "O talento acessa o link de cadastro — inclusive por meio dos nossos parceiros institucionais — e cria seu perfil em poucos minutos, com suporte em português, espanhol, inglês, francês e crioulo haitiano.",
  },
  {
    number: "02",
    cor: "bg-gradient-to-r from-ipe from-50% to-esg-strong to-50%",
    title: "Curadoria e matching inteligente",
    description:
      "Nossa equipe faz a curadoria de currículos e o algoritmo cruza competências, idiomas, experiência e perfil cultural com vagas ativas. Não é só banco de dados: é curadoria humana com apoio de IA.",
  },
  {
    number: "03",
    cor: "bg-esg-strong",
    title: "Empresa contrata com acompanhamento",
    description:
      "Empresas piloto recebem candidatos pré-qualificados, Relatório ESG do piloto e consultoria em mediação intercultural para integrar equipes e aumentar retenção.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-surface py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="self-start lg:sticky lg:top-32">
          <p className="eyebrow">Como funciona</p>
          <h2 className="titulo mt-3 text-4xl sm:text-5xl">
            Três passos para conectar talento plural e resultado real
          </h2>
        </div>

        <ol className="grid gap-12 md:gap-14">
          {steps.map((step) => (
            <li key={step.number}>
              <div aria-hidden className={`h-3 rounded-full ${step.cor}`} />
              <div className="mt-6 grid gap-3 sm:grid-cols-[5.5rem_1fr]">
                <span className="font-display text-5xl leading-none font-bold tracking-[-0.02em]">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-foreground-soft">
                    {step.description}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
