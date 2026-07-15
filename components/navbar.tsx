"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="flex items-center gap-3">

          <span className="text-3xl">🐅</span>

          <div>

            <h1 className="text-lg font-bold text-primary">
              Tigre Intelligence
            </h1>

            <p className="text-xs text-muted-foreground">
              Transformando dados em inteligência
            </p>

          </div>

        </Link>

        <nav className="hidden gap-8 md:flex">

          <a href="#funcionalidades">Funcionalidades</a>

          <a href="#sobre">Sobre</a>

          <a href="#contato">Contato</a>

        </nav>

        <Link
          href="/consultas/1"
          className="rounded-lg bg-primary px-5 py-2 text-white transition hover:opacity-90"
        >
          Entrar
        </Link>

      </div>
    </header>
  );
}