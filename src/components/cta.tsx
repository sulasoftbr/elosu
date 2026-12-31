import { Lados } from "./lados";

export function Cta() {
  return (
    <section id="cadastro" className="scroll-mt-32">
      <div className="container-page pb-14 md:pb-20">
        <h2 className="titulo max-w-[20ch] text-4xl md:text-6xl">
          Pronto para conectar talento plural e resultado real?
        </h2>
      </div>
      <Lados
        lados={[
          {
            titulo: "Para talentos",
            texto:
              "Crie seu perfil gratuitamente na plataforma, com suporte em 5 idiomas. Cadastro gratuito e multilíngue.",
            acao: "Criar meu perfil",
            href: "/cadastro/migrante",
          },
          {
            titulo: "Para empresas",
            texto:
              "Inscreva-se no piloto gratuito, receba o Relatório ESG do ciclo e agende sua consultoria em mediação intercultural.",
            acao: "Entrar no piloto gratuito",
            href: "/cadastro/empresa",
          },
        ]}
      />
    </section>
  );
}
