const steps = [
  {
    number: "01",
    title: "Cadastro multilíngue no ELOSU",
    description:
      "O talento acessa o link de cadastro — inclusive por meio dos nossos parceiros institucionais — e cria seu perfil em poucos minutos, com suporte em português, espanhol, inglês, francês e crioulo haitiano.",
  },
  {
    number: "02",
    title: "Curadoria e matching inteligente",
    description:
      "Nossa equipe faz a curadoria de currículos e o algoritmo cruza competências, idiomas, experiência e perfil cultural com vagas ativas. Não é só banco de dados: é curadoria humana com apoio de IA.",
  },
  {
    number: "03",
    title: "Empresa contrata com acompanhamento",
    description:
      "Empresas piloto recebem candidatos pré-qualificados, Relatório ESG do piloto e consultoria em mediação intercultural para integrar equipes e aumentar retenção.",
  },
];

// Los eslabones cuentan la secuencia: uno solo, dos que se acercan, enganchados.
function Desenho({ passo }: { passo: number }) {
  const x = [0, 22, 14][passo];
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      strokeWidth="5"
      className="h-20 w-32"
      aria-hidden
    >
      <rect x="3" y="3" width="20" height="20" rx="7" stroke="var(--color-ipe)" />
      {passo > 0 && (
        <rect
          x={3 + x}
          y="13"
          width="20"
          height="20"
          rx="7"
          stroke="var(--color-esg-strong)"
          transform={passo === 1 ? "translate(6 0)" : "translate(-4 0)"}
        />
      )}
      {passo === 2 && <path d="M23 10v6" stroke="var(--color-ipe)" />}
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section id="como-funciona" className="scroll-mt-16 py-24 md:py-36">
      <div className="container-page">
        <p className="text-lg text-foreground-soft">Como funciona</p>
        <h2 className="titulo mt-3 max-w-[18ch] text-4xl md:text-6xl">
          Três passos para conectar talento plural e resultado real
        </h2>

        <ol className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-10">
          {steps.map((step, i) => (
            <li key={step.number}>
              <Desenho passo={i} />
              <h3 className="mt-8 text-2xl leading-tight font-medium tracking-[-0.02em] text-balance">
                {step.title}
              </h3>
              <p className="mt-4 text-[17px] leading-relaxed text-foreground-soft">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
