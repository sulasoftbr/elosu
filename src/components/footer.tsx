import Link from "next/link";
import { Logo } from "./logo";

const columns = [
  {
    title: "Plataforma",
    links: [
      { label: "Como funciona", href: "/#como-funciona" },
      { label: "Sou Empresa", href: "/#empresas" },
      { label: "Piloto gratuito", href: "/#plano" },
      { label: "Entrar", href: "/entrar" },
    ],
  },
  {
    title: "Impacto",
    links: [
      { label: "ESG & Diversidade", href: "/#empresas" },
      { label: "Inclusão Produtiva", href: "/#como-funciona" },
      { label: "O que esperamos", href: "/#expectativas" },
    ],
  },
  {
    title: "Cadastro",
    links: [
      { label: "Sou Talento", href: "/cadastro/migrante" },
      { label: "Sou Empresa", href: "/cadastro/empresa" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-surface">
      <div className="container-page py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,0.8fr)] md:gap-8">
          <div className="max-w-sm">
            <Link href="/" aria-label="Elosu — início">
              <Logo />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-foreground-soft">
              Empresa de tecnologia e consultoria que conecta talentos plurais a
              empresas no Rio Grande do Sul.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm text-foreground-soft">
              Edição 2026
            </p>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-medium text-foreground-soft">
                {column.title}
              </h3>
              <ul className="mt-4 grid gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block py-0.5 font-medium transition-colors hover:text-esg-text hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm font-medium text-foreground-soft">
            Parceiros institucionais
          </p>
          {/* shortcut: nome em texto; trocar pelo logo quando o arquivo chegar */}
          <p className="font-display text-lg font-bold">Casa do Migrante</p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-foreground-soft">
            © 2026 Elosu · Porto Alegre, RS — Brasil
          </p>
          <p className="text-foreground-soft">
            Tecnologia · Consultoria · Indicadores ESG
          </p>
        </div>
      </div>
    </footer>
  );
}
