"use client";

import { useState } from "react";

export default function ConsultaIAButton() {
  const [loading, setLoading] = useState(false);

  async function executarConsulta() {
    setLoading(true);

    try {
      const resposta = await fetch("/api/ai-query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pergunta: "Digite sua pergunta para o banco aqui",
        }),
      });

      const dados = await resposta.json();

      console.log(dados);

    } catch (error) {
      console.error("Erro:", error);

    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={executarConsulta}
      disabled={loading}
      className="
        rounded-lg
        bg-blue-600
        px-6
        py-3
        text-white
        font-semibold
        hover:bg-blue-700
        disabled:opacity-50
        transition
      "
    >
      {loading ? "Consultando IA..." : "Consultar com IA"}
    </button>
  );
}