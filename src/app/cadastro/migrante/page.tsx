import type { Metadata } from "next";
import { FormPage } from "@/components/form-page";
import { MigrantForm } from "@/components/migrant-form";

export const metadata: Metadata = {
  title: "Cadastro de talento",
  description:
    "Crie seu perfil profissional no Elosu em poucos minutos, com suporte multilíngue e upload de currículo.",
};

export default function CadastroMigrantePage() {
  return (
    <FormPage
      fundo="bg-ipe"
      titulo="Crie seu perfil profissional"
      descricao="Em poucos minutos você monta seu perfil, envia seu currículo e começa a receber vagas compatíveis com a sua experiência — sem custo nenhum."
    >
      <MigrantForm />
    </FormPage>
  );
}
