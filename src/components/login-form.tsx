"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";

const labelClass = "block text-[15px] font-semibold text-ink";

export function LoginForm() {
  const router = useRouter();
  const [tipo, setTipo] = useState<"migrante" | "empresa">("migrante");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setErro(null);
    setEnviando(true);
    try {
      const resposta = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipo,
          email: form.get("email"),
          senha: form.get("senha"),
        }),
      });
      const dados = (await resposta.json().catch(() => null)) as {
        erro?: string;
        usuario?: unknown;
      } | null;
      if (!resposta.ok || !dados?.usuario) {
        setErro(dados?.erro ?? "Não foi possível entrar. Tente novamente.");
        return;
      }
      localStorage.setItem("elosu_usuario", JSON.stringify(dados.usuario));
      router.push("/painel");
    } catch {
      setErro("Falha de conexão com o servidor. Tente novamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <fieldset>
        <legend className={labelClass}>Tipo de conta</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(["migrante", "empresa"] as const).map((opcao) => (
            <label
              key={opcao}
              className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-[1.5px] border-line-strong font-semibold transition-colors has-checked:border-ink has-checked:bg-ipe-soft"
            >
              <input
                type="radio"
                name="tipo"
                value={opcao}
                checked={tipo === opcao}
                onChange={() => setTipo(opcao)}
                className="accent-ink"
              />
              {opcao === "migrante" ? "Talento" : "Empresa"}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="voce@email.com"
          className="campo"
        />
      </div>

      <div>
        <label htmlFor="senha" className={labelClass}>
          Senha
        </label>
        <input
          id="senha"
          name="senha"
          type="password"
          required
          autoComplete="current-password"
          placeholder="Sua senha"
          className="campo"
        />
      </div>

      {erro && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-[15px] font-semibold text-red-700"
        >
          {erro}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando}
        className="btn btn-primary w-full disabled:opacity-60"
      >
        <LogIn className="size-4" aria-hidden />
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
