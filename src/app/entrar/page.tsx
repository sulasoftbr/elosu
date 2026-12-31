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
      fundo="bg-mata text-paper"
      titulo="Entrar no Elosu"
      descricao={
        <>
          Acesse como talento ou empresa. Ainda não tem conta?{" "}
          <Link
            href="/cadastro"
            className="link font-medium"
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
