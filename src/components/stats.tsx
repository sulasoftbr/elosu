const stats = [
  { value: "1.2M+", label: "Talentos com vivência migratória no Brasil" },
  { value: "+40", label: "Nacionalidades no RS" },
  { value: "5", label: "Idiomas de suporte (PT, ES, EN, FR, crioulo)" },
  { value: "Gratuito", label: "Piloto para empresas pioneiras" },
];

export function Stats() {
  return (
    <section aria-label="Números do Elosu" className="container-page py-24 md:py-36">
      <dl className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-3 max-w-[13rem] leading-snug text-foreground-soft">
              {stat.label}
            </dt>
            <dd className="text-[clamp(2.25rem,4.6vw,4rem)] leading-none tracking-[-0.045em]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
