import type { Metadata } from "next";
import { FormPage } from "@/components/form-page";
import { EmpresaForm } from "@/components/empresa-form";

export const metadata: Metadata = {
  title: "Cadastro de empresa",
  description:
    "Cadastre sua empresa no Elosu e acesse candidatos pré-qualificados no piloto gratuito do Elosu.",
};

export default function CadastroEmpresaPage() {
  return (
    <FormPage
      fundo="bg-mata text-paper"
      titulo="Cadastre sua empresa"
      descricao="Acesse talentos plurais com curadoria humana e receba o Relatório ESG do piloto — gratuito para empresas pioneiras."
    >
      <EmpresaForm />
    </FormPage>
  );
}
