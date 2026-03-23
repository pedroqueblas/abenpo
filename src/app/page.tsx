import Link from "next/link";
import Image from "next/image";
import MascoteImg from "@/img/mascote.jpeg";
import LogoImg from "@/img/logo.jpeg";
import { redirect } from "next/navigation";

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

async function submitLead(formData: FormData) {
  "use server";

  const nome = String(formData.get("nome") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const whatsapp = String(formData.get("whatsapp") ?? "").trim();

  if (!nome || !email) {
    redirect("/?enviado=0#associar");
  }

  void whatsapp;

  redirect("/?enviado=1#associar");
}

function Container({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}

function SectionTitle({
  kicker,
  title,
  description,
}: {
  kicker?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      {kicker ? (
        <p className="text-sm font-semibold tracking-wide text-emerald-700">
          {kicker}
        </p>
      ) : null}
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-zinc-600">{description}</p>
      ) : null}
    </div>
  );
}

function Icon({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100">
      {children}
    </span>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="size-4"
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 0 1 .75-.75h10.69l-3.22-3.22a.75.75 0 1 1 1.06-1.06l4.5 4.5c.3.3.3.77 0 1.06l-4.5 4.5a.75.75 0 1 1-1.06-1.06l3.22-3.22H3.75A.75.75 0 0 1 3 10Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const benefits = [
  {
    title: "Rede e representatividade",
    description:
      "Conecte-se a profissionais da área e fortaleça a atuação institucional.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M16 11a4 4 0 1 0-8 0v2a4 4 0 0 0 8 0v-2Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M6 21c1.2-3 4-5 6-5s4.8 2 6 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Benefícios e parcerias",
    description:
      "Acesso a oportunidades, convênios e condições exclusivas para associados.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M20 7H4v14h16V7Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M16 3H8v4h8V3Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M9 14h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Eventos e capacitação",
    description:
      "Calendário de eventos, conteúdos e iniciativas para desenvolvimento contínuo.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M7 4v3M17 4v3M4 9h16M6 12h4m-4 4h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M6 6h12a2 2 0 0 1 2 2v13H4V8a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    title: "Credibilidade institucional",
    description:
      "Presença e autoridade: uma associação com comunicação clara e transparente.",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M12 2 20 6v6c0 5-3.5 9.4-8 10-4.5-.6-8-5-8-10V6l8-4Z"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="m9 12 2 2 4-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const events = [
  {
    title: "Encontro ABENPO",
    date: "Abril, 2026",
    description:
      "Atualizações da associação, networking e pautas estratégicas para associados.",
  },
  {
    title: "Webinar de Atualização",
    date: "Maio, 2026",
    description:
      "Conteúdo prático e direto, com convidados e espaço para perguntas.",
  },
  {
    title: "Oficina de Boas Práticas",
    date: "Junho, 2026",
    description:
      "Troca de experiências e modelos de atuação com foco em qualidade e ética.",
  },
];

const eventGallery = [
  {
    title: "Participação em evento",
    date: "2026",
    location: "Local",
    ariaLabel: "Espaço reservado para foto de participação em evento",
  },
  {
    title: "Palestra e networking",
    date: "2026",
    location: "Local",
    ariaLabel: "Espaço reservado para foto de palestra e networking",
  },
  {
    title: "Reunião institucional",
    date: "2026",
    location: "Local",
    ariaLabel: "Espaço reservado para foto de reunião institucional",
  },
  {
    title: "Workshop e capacitação",
    date: "2026",
    location: "Local",
    ariaLabel: "Espaço reservado para foto de workshop e capacitação",
  },
  {
    title: "Ação em comunidade",
    date: "2026",
    location: "Local",
    ariaLabel: "Espaço reservado para foto de ação em comunidade",
  },
  {
    title: "Registro do encontro",
    date: "2026",
    location: "Local",
    ariaLabel: "Espaço reservado para registro fotográfico do encontro",
  },
];

const boardMembers = [
  { id: "presidencia", name: "Nome Sobrenome", role: "Presidente(a)" },
  { id: "vice", name: "Nome Sobrenome", role: "Vice-presidente(a)" },
  { id: "secretaria", name: "Nome Sobrenome", role: "Secretário(a)" },
  { id: "tesouraria", name: "Nome Sobrenome", role: "Tesoureiro(a)" },
  { id: "diretoria-1", name: "Nome Sobrenome", role: "Diretor(a)" },
  { id: "diretoria-2", name: "Nome Sobrenome", role: "Diretor(a)" },
];

function InitialsAvatar({ name }: { name: string }) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters =
    parts.length >= 2
      ? `${parts[0][0]}${parts[1][0]}`
      : parts.length === 1
        ? parts[0].slice(0, 2)
        : "AB";

  return (
    <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-sm font-semibold text-emerald-900 ring-1 ring-emerald-100">
      {letters.toUpperCase()}
    </div>
  );
}

const steps = [
  {
    title: "Cadastre seu interesse",
    description:
      "Envie seus dados para iniciarmos o processo de associação de forma simples.",
  },
  {
    title: "Validação e orientações",
    description:
      "A equipe retorna com os próximos passos, documentos e informações necessárias.",
  },
  {
    title: "Acesso do associado",
    description:
      "Com a associação ativa, você passa a ter acesso à área do associado e benefícios.",
  },
];

const testimonials = [
  {
    name: "Associado(a)",
    role: "Profissional da área",
    quote:
      "A ABENPO trouxe mais clareza institucional e oportunidades reais de conexão com a comunidade.",
  },
  {
    name: "Associado(a)",
    role: "Especialista",
    quote:
      "Os eventos e a troca com outros profissionais agregam muito, principalmente para quem busca atualização.",
  },
  {
    name: "Associado(a)",
    role: "Liderança",
    quote:
      "A representatividade fortalece a área e melhora nossa visibilidade. A comunicação ficou mais objetiva.",
  },
];

export default async function Home({ searchParams }: PageProps) {
  const resolvedSearchParams = (await searchParams) ?? {};

  const enviado =
    typeof resolvedSearchParams.enviado === "string"
      ? resolvedSearchParams.enviado
      : undefined;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 bg-emerald-900/25 backdrop-blur-md backdrop-saturate-150 border border-emerald-300/30 shadow-sm">
        <Container>
          <div className="flex h-16 items-center justify-between gap-4">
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
            <nav className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
              <a className="hover:text-zinc-950" href="#sobre">
                Sobre
              </a>
              <a className="hover:text-zinc-950" href="#beneficios">
                Benefícios
              </a>
              <a className="hover:text-zinc-950" href="#eventos">
                Eventos
              </a>
              <a className="hover:text-zinc-950" href="#galeria">
                Fotos
              </a>
              <a className="hover:text-zinc-950" href="#como-funciona">
                Como funciona
              </a>
              <a className="hover:text-zinc-950" href="#depoimentos">
                Depoimentos
              </a>
              <a className="hover:text-zinc-950" href="#diretoria">
                Diretoria
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <Link
                href="/area-do-associado"
                className="hidden rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-50 sm:inline-flex"
              >
                Área do associado
              </Link>
              <a
                href="#associar"
                className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                Se tornar associado
              </a>
            </div>
          </div>
        </Container>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl" />
            <div className="absolute -bottom-24 right-[-6rem] h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl" />
          </div>
          <Container>
            <div className="relative py-14 sm:py-20">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-3xl bg-white/60 p-6 ring-1 ring-white/60 backdrop-blur">
                  <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-100">
                    Visibilidade • Credibilidade • Crescimento
                  </p>
                  <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
                    ABENPO: uma associação moderna para fortalecer a área
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-600 sm:text-lg">
                    Comunicação direta, benefícios claros e acesso simples à área do associado.
                    Construa conexões, ganhe representatividade e participe de eventos.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href="#associar"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-emerald-600 to-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-md ring-1 ring-emerald-700/30 transition transform hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      Se tornar associado
                      <ArrowRightIcon />
                    </a>
                    <Link
                      href="/area-do-associado"
                      className="inline-flex items-center justify-center rounded-full border border-emerald-300 bg-white/80 px-6 py-3 text-sm font-semibold text-emerald-800 shadow-sm backdrop-blur transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      Área do associado
                    </Link>
                  </div>
                  
                </div>
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
                    <div className="absolute -top-16 -right-20 h-48 w-48 rounded-full bg-emerald-200/40 blur-2xl" />
                    <div className="relative flex items-center justify-center">
                      <Image
                        src={MascoteImg}
                        alt="Mascote ABENPO"
                        priority
                        sizes="(min-width:1024px) 320px, 100vw"
                        className="w-[320px] h-auto drop-shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
        

        <section id="sobre" className="py-14 sm:py-20">
          <Container>
            <div className="grid gap-10">
              <div>
                <SectionTitle
                  kicker="Institucional"
                  title="Sobre a ABENPO"
                  description="Uma associação com posicionamento claro, comunicação objetiva e foco em fortalecer a comunidade."
                />
                <div className="mt-8 space-y-4 text-base leading-7 text-zinc-600">
                  <p>
                    A ABENPO existe para ampliar a visibilidade institucional, apoiar profissionais e
                    organizar iniciativas que gerem valor para a área.
                  </p>
                  <p>
                    Nesta nova landing page, a navegação é simples e mobile-first: benefícios
                    aparecem com destaque e as ações principais ficam sempre acessíveis.
                  </p>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <a
                    href="#beneficios"
                    className="group flex items-start gap-3 rounded-2xl bg-emerald-600 p-4 text-white ring-1 ring-emerald-700 transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <Icon>
                      <svg viewBox="0 0 24 24" fill="none" className="size-5">
                        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 7v5l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </Icon>
                    <div>
                      <p className="text-sm font-semibold">Missão</p>
                      <p className="mt-1 text-xs leading-5 opacity-90">
                        Representatividade, conexão e iniciativas de valor.
                      </p>
                    </div>
                  </a>
                  <a
                    href="#eventos"
                    className="group flex items-start gap-3 rounded-2xl bg-emerald-600 p-4 text-white ring-1 ring-emerald-700 transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <Icon>
                      <svg viewBox="0 0 24 24" fill="none" className="size-5">
                        <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z" stroke="currentColor" strokeWidth="2" />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </Icon>
                    <div>
                      <p className="text-sm font-semibold">Visão</p>
                      <p className="mt-1 text-xs leading-5 opacity-90">
                        Referência institucional com comunicação clara.
                      </p>
                    </div>
                  </a>
                  <a
                    href="#sobre"
                    className="group flex items-start gap-3 rounded-2xl bg-emerald-600 p-4 text-white ring-1 ring-emerald-700 transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <Icon>
                      <svg viewBox="0 0 24 24" fill="none" className="size-5">
                        <path d="M12 3 4 9v6l8 6 8-6V9l-8-6Z" stroke="currentColor" strokeWidth="2" />
                        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Icon>
                    <div>
                      <p className="text-sm font-semibold">Valores</p>
                      <p className="mt-1 text-xs leading-5 opacity-90">
                        Ética, transparência, colaboração e resultados.
                      </p>
                    </div>
                  </a>
                  <a
                    href="#como-funciona"
                    className="group flex items-start gap-3 rounded-2xl bg-emerald-600 p-4 text-white ring-1 ring-emerald-700 transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                  >
                    <Icon>
                      <svg viewBox="0 0 24 24" fill="none" className="size-5">
                        <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" />
                        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </Icon>
                    <div>
                      <p className="text-sm font-semibold">Foco</p>
                      <p className="mt-1 text-xs leading-5 opacity-90">
                        UX acessível, performance e clareza na adesão.
                      </p>
                    </div>
                  </a>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#beneficios"
                    className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
                  >
                    Ver benefícios
                  </a>
                  <a
                    href="#eventos"
                    className="inline-flex items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 px-6 py-3 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                  >
                    Próximos eventos
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section id="beneficios" className="bg-zinc-50 py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-10">
              <SectionTitle
                kicker="Por que se associar"
                title="Benefícios que aumentam valor e credibilidade"
                description="Uma proposta clara: apoiar você no dia a dia e fortalecer a atuação institucional."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="group relative overflow-hidden rounded-3xl border border-white/30 bg-white/60 p-6 shadow-sm ring-1 ring-white/40 backdrop-blur transition-all hover:-translate-y-1 hover:shadow-lg hover:ring-emerald-200"
                  >
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-300/20 blur-3xl" />
                      <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-emerald-400/15 blur-3xl" />
                    </div>
                    <div className="relative">
                    <Icon>{benefit.icon}</Icon>
                    <h3 className="mt-5 text-base font-semibold text-zinc-950">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {benefit.description}
                    </p>
                    <a
                      href="#associar"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-950"
                    >
                      Quero me associar
                      <ArrowRightIcon />
                    </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="eventos" className="py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-10">
              <SectionTitle
                kicker="Agenda"
                title="Eventos e iniciativas"
                description="Organização e visibilidade: cards claros, datas em destaque e CTA direto."
              />
              <div className="grid gap-4 lg:grid-cols-3">
                {events.map((event) => (
                  <article
                    key={event.title}
                    className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-base font-semibold text-zinc-950">
                        {event.title}
                      </h3>
                      <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-100">
                        {event.date}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                      {event.description}
                    </p>
                    <div className="mt-6 flex items-center gap-2">
                      <a
                        href="#associar"
                        className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                      >
                        Participar
                      </a>
                      <a
                        href="#como-funciona"
                        className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
                      >
                        Como funciona
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="galeria" className="bg-zinc-50 py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-10">
              <SectionTitle
                kicker="Galeria"
                title="Fotos de eventos que estamos participando"
                description="Espaço organizado para destacar presença, participação e visibilidade institucional."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {eventGallery.map((photo) => (
                  <div
                    key={`${photo.title}-${photo.date}`}
                    className="group overflow-hidden rounded-3xl border border-zinc-100 bg-white shadow-sm"
                  >
                    <div
                      role="img"
                      aria-label={photo.ariaLabel}
                      className="relative aspect-[4/3] bg-gradient-to-br from-emerald-100 via-white to-emerald-50"
                    >
                      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
                        <div className="absolute inset-0 bg-emerald-600/5" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-zinc-950/50 to-transparent p-4">
                        <p className="text-sm font-semibold text-white">
                          {photo.title}
                        </p>
                        <p className="mt-1 text-xs text-white/80">
                          {photo.location} • {photo.date}
                        </p>
                      </div>
                    </div>
                    <div className="p-5">
                      <p className="text-sm font-semibold text-zinc-950">
                        {photo.title}
                      </p>
                      <p className="mt-1 text-sm text-zinc-600">
                        {photo.location} • {photo.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="como-funciona" className="bg-white py-14 sm:py-20">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionTitle
                  kicker="Processo"
                  title="Como funciona para se associar"
                  description="Um fluxo simples, com etapas claras e comunicação objetiva."
                />
              </div>
              <div className="lg:col-span-7">
                <ol className="space-y-4">
                  {steps.map((step, index) => (
                    <li
                      key={step.title}
                      className="relative rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                          <span className="inline-flex size-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold text-white">
                            {index + 1}
                          </span>
                          {index < steps.length - 1 ? (
                            <span className="mt-3 h-8 w-px bg-emerald-200" />
                          ) : null}
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-zinc-950">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-zinc-600">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Container>
        </section>

        <section id="depoimentos" className="bg-zinc-50 py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-10">
              <SectionTitle
                kicker="Credibilidade"
                title="Depoimentos"
                description="Bordas suaves em verde para reforçar confiança e autoridade."
              />
              <div className="grid gap-4 lg:grid-cols-3">
                {testimonials.map((t) => (
                  <figure
                    key={`${t.name}-${t.role}`}
                    className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm"
                  >
                    <blockquote className="text-sm leading-7 text-zinc-700">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-zinc-950">
                          {t.name}
                        </p>
                        <p className="text-xs text-zinc-500">{t.role}</p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900 ring-1 ring-emerald-100">
                        Associado
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section id="diretoria" className="py-14 sm:py-20">
          <Container>
            <div className="flex flex-col gap-10">
              <SectionTitle
                kicker="Governança"
                title="Diretoria"
                description="Espaço para fotos e identificação da diretoria, reforçando transparência e credibilidade."
              />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {boardMembers.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-3xl border border-zinc-100 bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-center gap-4">
                      <InitialsAvatar name={member.name} />
                      <div>
                        <p className="text-sm font-semibold text-zinc-950">
                          {member.name}
                        </p>
                        <p className="mt-1 text-sm text-zinc-600">
                          {member.role}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 rounded-2xl bg-emerald-50 p-4 ring-1 ring-emerald-100">
                      <p className="text-xs font-semibold text-emerald-900">
                        Espaço para foto
                      </p>
                      <p className="mt-1 text-xs leading-5 text-emerald-900/80">
                        Substitua pelo retrato oficial da diretoria quando disponível.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section
          id="associar"
          className="bg-emerald-700 py-14 text-white sm:py-20"
        >
          <Container>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Pronto para se tornar associado?
                </h2>
                <p className="mt-4 text-base leading-7 text-emerald-50">
                  Envie seus dados e receba o retorno com os próximos passos. Estrutura preparada
                  para integração com Firebase.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    form="lead-form"
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-900 shadow-sm transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Enviar interesse
                  </button>
                  <Link
                    href="/area-do-associado"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Área do associado
                  </Link>
                </div>
                {enviado === "1" ? (
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-sm font-semibold">
                      Interesse enviado com sucesso.
                    </p>
                    <p className="mt-1 text-sm text-emerald-50">
                      Em breve entraremos em contato com as próximas etapas.
                    </p>
                  </div>
                ) : enviado === "0" ? (
                  <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                    <p className="text-sm font-semibold">
                      Preencha nome e e-mail para enviar.
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="lg:col-span-6">
                <form
                  id="lead-form"
                  action={submitLead}
                  className="rounded-3xl bg-white p-6 text-zinc-950 shadow-sm"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="nome"
                        className="text-sm font-semibold text-zinc-900"
                      >
                        Nome
                      </label>
                      <input
                        id="nome"
                        name="nome"
                        autoComplete="name"
                        placeholder="Seu nome completo"
                        className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none ring-0 placeholder:text-zinc-400 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-semibold text-zinc-900"
                      >
                        E-mail
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="voce@exemplo.com"
                        className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none ring-0 placeholder:text-zinc-400 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="whatsapp"
                        className="text-sm font-semibold text-zinc-900"
                      >
                        WhatsApp (opcional)
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="(00) 00000-0000"
                        className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 shadow-sm outline-none ring-0 placeholder:text-zinc-400 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-100"
                      />
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-zinc-500">
                    Ao enviar, você autoriza contato da ABENPO para orientações do processo.
                  </p>
                </form>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <footer className="bg-emerald-950 py-10 text-white">
        <Container>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-sm font-semibold text-white">
                  AB
                </span>
                <span className="text-sm font-semibold tracking-tight">
                  ABENPO
                </span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-6 text-emerald-50/90">
                Landing page moderna e mobile-first para melhorar clareza, credibilidade e captação
                de novos associados.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <p className="text-sm font-semibold">Navegação</p>
                  <ul className="mt-3 space-y-2 text-sm text-emerald-50/90">
                    <li>
                      <a className="hover:text-white" href="#sobre">
                        Sobre
                      </a>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#beneficios">
                        Benefícios
                      </a>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#eventos">
                        Eventos
                      </a>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#galeria">
                        Fotos
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">Associados</p>
                  <ul className="mt-3 space-y-2 text-sm text-emerald-50/90">
                    <li>
                      <Link className="hover:text-white" href="/area-do-associado">
                        Área do associado
                      </Link>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#associar">
                        Se associar
                      </a>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#depoimentos">
                        Depoimentos
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold">Institucional</p>
                  <ul className="mt-3 space-y-2 text-sm text-emerald-50/90">
                    <li>
                      <a className="hover:text-white" href="#como-funciona">
                        Como funciona
                      </a>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#diretoria">
                        Diretoria
                      </a>
                    </li>
                    <li>
                      <a className="hover:text-white" href="#associar">
                        Contato
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-xs text-emerald-50/80">
            © {new Date().getFullYear()} ABENPO. Todos os direitos reservados.
          </div>
        </Container>
      </footer>
    </div>
  );
}
