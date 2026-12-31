const stats = [
  { value: "1.2M+", label: "Talentos com vivência migratória no Brasil" },
  { value: "+40", label: "Nacionalidades no RS" },
  { value: "5", label: "Idiomas de suporte (PT, ES, EN, FR, crioulo)" },
  { value: "Gratuito", label: "Piloto para empresas pioneiras" },
];

export function Stats() {
  return (
    <section aria-label="Números do Elosu" className="container-page">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line py-10 md:py-12 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-[15rem] text-[15px] leading-snug text-foreground-soft">
              {stat.label}
            </dt>
            <dd className="font-display text-4xl leading-none font-bold tracking-[-0.02em] sm:text-5xl">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
