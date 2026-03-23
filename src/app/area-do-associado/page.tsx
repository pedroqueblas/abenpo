import Link from "next/link";
import Image from "next/image";
import LogoImg from "@/img/logo.jpeg";

export default function AreaDoAssociadoPage() {
  return (
    <div className="min-h-dvh bg-zinc-50">
      <header className="bg-emerald-900/25 backdrop-blur-md backdrop-saturate-150 border border-emerald-300/30 shadow-sm">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={LogoImg}
              alt="Logo ABENPO"
              priority
              sizes="32px"
              className="w-8 h-auto rounded-xl bg-white p-1 ring-1 ring-emerald-100"
            />
            <span className="text-sm font-semibold tracking-tight text-zinc-950">
              ABENPO
            </span>
          </Link>
          <Link
            href="/#associar"
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Se tornar associado
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm sm:p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
            Área do associado
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
            Este espaço fica preparado para autenticação e dados do associado (ex.: Firebase). Aqui
            você poderá acessar comunicados, conteúdos e benefícios exclusivos.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              disabled
            >
              Entrar (em breve)
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
            >
              Voltar para a página inicial
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
