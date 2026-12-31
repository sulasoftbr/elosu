import Link from "next/link";

type Lado = { titulo: string; texto: string; acao: string; href: string };

const cores = ["bg-ipe text-ink", "bg-mata text-paper"];

// Mitad talento, mitad empresa, a sangre. El lado señalado gana un poco de espacio.
export function Lados({ lados }: { lados: [Lado, Lado] }) {
  return (
    <div className="flex flex-col md:flex-row">
      {lados.map((lado, i) => (
        <Link
          key={lado.href}
          href={lado.href}
          className={`group flex min-h-[22rem] flex-1 flex-col px-5 py-12 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:-outline-offset-8 sm:px-8 md:min-h-[30rem] md:py-16 md:hover:grow-[1.18] lg:px-16 ${
            i ? "focus-visible:outline-ipe" : "margem-esq!"
          } ${cores[i]}`}
        >
          <h2 className="titulo text-4xl md:text-6xl">{lado.titulo}</h2>
          <p className="mt-6 mb-12 max-w-[26rem] text-lg leading-relaxed">
            {lado.texto}
          </p>
          <span className="link mt-auto self-start text-xl font-medium group-hover:underline-offset-[0.45em]">
            {lado.acao}
          </span>
        </Link>
      ))}
    </div>
  );
}
