const skills = [
  { label: "Análise de dados", value: 92 },
  { label: "Português (B2)", value: 84 },
  { label: "Liderança de equipe", value: 76 },
];

export function Match() {
  return (
    <section id="match" className="faixa bg-ipe py-20 md:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col">
          <p>Prévia da plataforma</p>
          <h2 className="titulo mt-6 text-5xl md:text-7xl">Marie L.</h2>
          <p className="mt-4 text-xl leading-snug">
            Analista de dados
            <br />
            Porto Alegre, RS
          </p>
          <p className="mt-6 text-xl leading-snug">
            Francês, português, inglês e crioulo
          </p>
          <a href="#como-funciona" className="link mt-10 self-start py-2 font-medium lg:mt-auto">
            Conhecer a curadoria
          </a>
        </div>

        <div>
          <p className="flex items-end gap-4">
            <span className="text-[clamp(6rem,14vw,11rem)] leading-[0.8] tracking-[-0.06em]">
              96%
            </span>
            <span className="leading-tight">
              Match
              <br />
              inteligente
            </span>
          </p>
          <dl className="mt-14 space-y-6">
            {skills.map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between text-lg">
                  <dt>{skill.label}</dt>
                  <dd>{skill.value}%</dd>
                </div>
                <div aria-hidden className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/15">
                  <div
                    className="barra h-full rounded-full bg-ink"
                    style={{ width: `${skill.value}%` }}
                  />
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-8">Prévia do matching por competências</p>
        </div>
      </div>
    </section>
  );
}
