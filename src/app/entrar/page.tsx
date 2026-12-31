import type { Metadata } from "next";
import Link from "next/link";
import { FormPage } from "@/components/form-page";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Entrar",
  description:
    "Acesse sua conta no Elosu — área do talento e painel da empresa.",
};

export default function EntrarPage() {
  return (
    <FormPage
      fundo="bg-surface"
      titulo="Entrar no Elosu"
      descricao={
        <>
          Acesse como talento ou empresa. Ainda não tem conta?{" "}
          <Link
            href="/cadastro"
            className="font-semibold text-esg-text underline underline-offset-4"
          >
            Cadastre-se
          </Link>
          .
        </>
      }
    >
      <LoginForm />
    </FormPage>
  );
}
