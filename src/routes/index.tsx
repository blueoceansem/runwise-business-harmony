import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  CalendarCheck,
  ChevronRight,
  Flame,
  Headset,
  Inbox,
  LayoutGrid,
  MessageCircle,
  MessagesSquare,
  Rocket,
  Sparkles,
  Star,
  TrendingUp,
  UserCog,
  Users,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/landing/Reveal";
import heroBg from "@/assets/hero.jpg.asset.json";
import glowBg from "@/assets/shape.png.asset.json";
import glowBg2 from "@/assets/shape1.png.asset.json";
import logoColor from "@/assets/logo_run2bizrod.png.asset.json";
import logoWhite from "@/assets/logo-run2b.png.asset.json";
import mascGartner from "@/assets/m14.png.asset.json";
import mascPink from "@/assets/m15.png.asset.json";
import mascGlobe from "@/assets/m16.png.asset.json";
import mascLab from "@/assets/m18.png.asset.json";

const clientModules = import.meta.glob<{ url: string }>("../assets/clients/*.asset.json", {
  eager: true,
  import: "default",
});
const clients = Object.keys(clientModules)
  .sort((a, b) => parseInt(a.split("/").pop() ?? "0") - parseInt(b.split("/").pop() ?? "0"))
  .map((k) => clientModules[k]?.url ?? "")
  .filter(Boolean);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Run2biz · MyDesk, MyClient, MyEngage e MyTalents com IA" },
      {
        name: "description",
        content:
          "Chamados, vendas, WhatsApp e gestão de pessoas com IA. Assine e comece a usar no mesmo dia, sem taxa de setup e sem fidelidade.",
      },
      { property: "og:title", content: "Run2biz · Quatro apps com IA para sua empresa" },
      {
        property: "og:description",
        content: "MyDesk, MyClient, MyEngage e MyTalents: chamados, vendas, WhatsApp e RH com IA.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] ${
        light ? "bg-primary-foreground/10 text-brand-glow" : "bg-accent text-brand"
      }`}
    >
      <Sparkles className="size-3.5 animate-pulse" />
      {children}
    </span>
  );
}

function CtaButton({ children, href = "#formulario" }: { children: string; href?: string }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-2 rounded-full bg-(image:--gradient-brand) px-7 py-4 text-base font-semibold text-primary-foreground shadow-(--shadow-brand) transition-transform duration-300 hover:-translate-y-1 animate-pulse-ring"
    >
      {children}
      <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="h-1.5 bg-(image:--gradient-brand)" />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <img src={logoWhite.url} alt="Run2biz" className="h-10 w-auto brightness-0 invert" />
        <a
          href="#formulario"
          className="hidden items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-brand-glow sm:inline-flex"
        >
          Fale com um especialista! <ChevronRight className="size-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-navy-deep bg-cover bg-center pb-28 pt-40 text-primary-foreground"
      style={{ backgroundImage: `url(${heroBg.url})` }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <Eyebrow light>MyDesk · MyClient · MyEngage · MyTalents</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.4rem]">
              Dono de empresa em crescimento, cada área presa numa ferramenta diferente é{" "}
              <span className="text-brand">venda, tempo e dinheiro vazando no caminho.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg text-primary-foreground/80">
              Com MyDesk, MyClient, MyEngage e MyTalents, a Run2biz organiza chamados, vendas, WhatsApp e
              gestão de pessoas com IA. Assine e comece a usar no mesmo dia, sem taxa de setup e sem
              fidelidade.
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-9 flex flex-wrap items-center gap-6">
            <CtaButton>Fale com um especialista!</CtaButton>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-4 backdrop-blur-md sm:inline-flex">
              <div className="flex text-brand-glow">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-5 fill-current" />
                ))}
              </div>
              <p className="text-sm text-primary-foreground/90">
                Nota <strong>4.8/5</strong> no Gartner Peer Insights e <strong>18 certificações</strong>{" "}
                PinkVERIFY.
              </p>
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="relative hidden lg:block">
          <div className="absolute inset-10 rounded-full bg-brand/30 blur-3xl" />
          <img
            src={mascGartner.url}
            alt="Mascote Run2biz com selo Gartner Peer Insights 4.8"
            className="relative w-full animate-float rounded-[2rem] shadow-2xl"
            fetchPriority="high"
          />
          <img
            src={mascPink.url}
            alt="Mascote Run2biz com selo PinkVERIFY 18 processos"
            className="absolute -bottom-16 -left-16 w-52 rotate-[-6deg] rounded-3xl border-4 border-primary-foreground/80 shadow-2xl animate-float [animation-delay:1.5s]"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Clients() {
  const row = [...clients, ...clients];
  return (
    <section className="relative border-b border-border bg-background py-14">
      <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Empresas que confiam na Run2biz
      </p>
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
          {row.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={i < clients.length ? "Cliente Run2biz" : ""}
              aria-hidden={i >= clients.length}
              loading="lazy"
              className="h-16 w-auto shrink-0 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type Item = { icon: LucideIcon; title: string; text: string };

const pains: Item[] = [
  {
    icon: Inbox,
    title: "Chamado perdido entre e-mail e mensagem",
    text: "Pedidos de TI, RH, Financeiro e Facilities chegam por todo lado, e ninguém sabe o que já foi resolvido.",
  },
  {
    icon: Flame,
    title: "Lead que esfria sem retorno",
    text: "Sem follow-up organizado, o time comercial perde a oportunidade mais quente para quem respondeu primeiro.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp sem controle",
    text: "Atendimento e campanhas no mesmo celular, sem funil e sem saber o que gera venda.",
  },
  {
    icon: UserCog,
    title: "RH no manual",
    text: "Admissão, avaliação, escala e desligamento espalhados em planilhas e documentos soltos.",
  },
];

function Pains() {
  return (
    <section
      className="relative overflow-hidden bg-background bg-cover bg-center py-24"
      style={{ backgroundImage: `url(${glowBg.url})` }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>O problema</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy md:text-4xl">
            A empresa cresce. <span className="text-brand">A bagunça entre as áreas cresce junto.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Quando cada time trabalha do seu jeito, o chamado atrasa, o lead esfria e o RH vira papelada.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="group h-full rounded-3xl border border-border bg-card/80 p-7 shadow-(--shadow-soft) backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-brand/40">
                <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-brand transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <p.icon className="size-7 icon-wiggle" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const apps: (Item & { name: string; tag: string })[] = [
  {
    icon: Headset,
    name: "MyDesk",
    tag: "Service Desk com IA",
    title: "MyDesk · Service Desk com IA",
    text: "Centraliza os chamados de TI, RH, Financeiro e Facilities, automatiza o fluxo e sugere a resolução dentro do próprio ticket.",
  },
  {
    icon: TrendingUp,
    name: "MyClient",
    tag: "CRM com IA",
    title: "MyClient · CRM com IA",
    text: "Funil visual em kanban, follow-up automático e IA que prioriza os leads mais quentes, com WhatsApp conversacional integrado.",
  },
  {
    icon: MessagesSquare,
    name: "MyEngage",
    tag: "WhatsApp com IA",
    title: "MyEngage · WhatsApp com IA",
    text: "Atendimento e campanhas em uma plataforma, com funis conversacionais, disparo em massa e vendedor com IA pela API oficial do WhatsApp, sem programação.",
  },
  {
    icon: Users,
    name: "MyTalents",
    tag: "Gestão de pessoas com IA",
    title: "MyTalents · Gestão de pessoas com IA",
    text: "Toda a jornada do colaborador em um fluxo só: recrutamento com IA, admissão, avaliação, escala e desligamento.",
  },
];

function Solution() {
  return (
    <section className="relative overflow-hidden bg-(image:--gradient-navy) py-24 text-primary-foreground">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full border border-primary-foreground/10 animate-spin-slow" />
      <div className="pointer-events-none absolute -bottom-52 -left-32 size-[30rem] rounded-full bg-brand/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <Reveal className="max-w-3xl">
            <Eyebrow light>A solução</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
              Quatro apps com IA para cada área da sua empresa{" "}
              <span className="text-brand">funcionar no ritmo do crescimento.</span>
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/75">
              Use um, dois ou os quatro, de acordo com o que a sua operação precisa agora.
            </p>
          </Reveal>
          <Reveal delay={150} className="hidden lg:block">
            <img
              src={mascLab.url}
              alt="Mascote Run2biz analisando o MyDesk"
              loading="lazy"
              className="w-64 animate-float rounded-3xl shadow-2xl"
            />
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {apps.map((a, i) => (
            <Reveal key={a.name} delay={i * 120}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-primary-foreground/10 bg-primary-foreground/5 p-8 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:bg-primary-foreground/10">
                <div className="absolute -right-10 -top-10 size-40 rounded-full bg-brand/0 blur-2xl transition group-hover:bg-brand/30" />
                <div className="relative flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-(image:--gradient-brand) shadow-(--shadow-brand)">
                    <a.icon className="size-7 icon-wiggle" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold">{a.name}</h3>
                    <p className="text-sm font-medium text-brand-glow">{a.tag}</p>
                  </div>
                </div>
                <p className="relative mt-5 leading-relaxed text-primary-foreground/80">{a.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <CtaButton>Quero ver os apps funcionando!</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}

const benefits: Item[] = [
  {
    icon: Zap,
    title: "Venda para o lead certo na hora certa",
    text: "O MyClient mostra quais oportunidades estão mais quentes e automatiza o acompanhamento de cada uma.",
  },
  {
    icon: BrainCircuit,
    title: "Resolva chamados mais rápido",
    text: "O MyDesk sugere a resolução dentro do ticket e automatiza as rotinas que tomam tempo da equipe.",
  },
  {
    icon: Bot,
    title: "Transforme o WhatsApp em canal de venda",
    text: "O MyEngage organiza funis e campanhas e coloca um vendedor com IA para atender quando seu time não está disponível.",
  },
  {
    icon: CalendarCheck,
    title: "Tire o RH do papel",
    text: "O MyTalents conecta recrutamento, admissão, avaliação e desligamento em um único fluxo.",
  },
];

function Benefits() {
  return (
    <section
      className="relative overflow-hidden bg-background bg-cover bg-center py-24"
      style={{ backgroundImage: `url(${glowBg2.url})` }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-(image:--gradient-brand) opacity-20 blur-2xl" />
          <img
            src={mascGlobe.url}
            alt="Mascote Run2biz com painel de dados"
            loading="lazy"
            className="relative w-full rounded-[2rem] shadow-(--shadow-soft)"
          />
          <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl bg-card p-4 shadow-(--shadow-soft) animate-float">
            <div className="flex size-10 items-center justify-center rounded-xl bg-accent text-brand">
              <Sparkles className="size-5" />
            </div>
            <p className="text-sm font-semibold text-navy">IA em cada área</p>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <Eyebrow>Benefícios</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy md:text-4xl">
              Menos ferramenta solta, <span className="text-brand">mais resultado em cada área.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Cada app resolve uma frente da operação, com a mesma tecnologia usada por grandes empresas.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 100}>
                <div className="group h-full rounded-2xl border border-border bg-card p-6 transition hover:shadow-(--shadow-soft)">
                  <b.icon className="size-8 text-sky icon-wiggle" />
                  <h3 className="mt-4 font-semibold text-navy">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const steps: Item[] = [
  { icon: LayoutGrid, title: "Escolha o app", text: "MyDesk, MyClient, MyEngage ou MyTalents, separados ou juntos." },
  { icon: Wallet, title: "Pague por usuário", text: "Cobrança por usuário por mês, sem taxa de setup e sem fidelidade." },
  { icon: Rocket, title: "Comece no mesmo dia", text: "Ambiente isolado para a sua empresa e suporte em português." },
];

function Steps() {
  return (
    <section className="relative overflow-hidden bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>Como começar</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-navy md:text-4xl">
            Comece pelo app que a sua empresa <span className="text-brand">mais precisa hoje.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Sem projeto de implantação: você assina e já começa a usar.
          </p>
        </Reveal>
        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-brand/40 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 150} className="relative text-center">
              <div className="group mx-auto flex size-20 items-center justify-center rounded-full bg-card shadow-(--shadow-soft) ring-8 ring-secondary">
                <s.icon className="size-9 text-brand icon-wiggle" />
                <span className="absolute -mt-16 ml-16 flex size-8 items-center justify-center rounded-full bg-navy text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-navy">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 text-center">
          <CtaButton>Quero começar agora!</CtaButton>
        </Reveal>
      </div>
    </section>
  );
}

const fieldCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground outline-hidden transition placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-brand/20";

function LeadForm() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    toast.success("Recebemos seus dados! Um especialista da Run2biz vai falar com você em breve.");
    e.currentTarget.reset();
  }
  return (
    <section
      id="formulario"
      className="relative overflow-hidden bg-navy-deep bg-cover bg-center py-24 text-primary-foreground"
      style={{ backgroundImage: `url(${heroBg.url})` }}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <Eyebrow light>Fale com a Run2biz</Eyebrow>
          <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
            Qual área da sua empresa precisa de <span className="text-brand">mais controle hoje?</span>
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/75">
            Conte como sua operação funciona e fale com um especialista da Run2biz.
          </p>
          <img
            src={mascPink.url}
            alt="Mascote Run2biz"
            loading="lazy"
            className="mt-10 hidden w-72 animate-float rounded-3xl shadow-2xl lg:block"
          />
        </Reveal>
        <Reveal delay={150}>
          <form
            onSubmit={onSubmit}
            className="grid gap-4 rounded-[2rem] bg-card p-8 text-card-foreground shadow-2xl sm:grid-cols-2"
          >
            <input required name="nome" placeholder="Nome completo" aria-label="Nome completo" className={`${fieldCls} sm:col-span-2`} />
            <input required type="email" name="email" placeholder="E-mail corporativo" aria-label="E-mail corporativo" className={fieldCls} />
            <input required type="tel" name="whatsapp" placeholder="WhatsApp com DDD" aria-label="WhatsApp com DDD" className={fieldCls} />
            <input required name="empresa" placeholder="Nome da empresa" aria-label="Nome da empresa" className={fieldCls} />
            <input required name="cargo" placeholder="Cargo" aria-label="Cargo" className={fieldCls} />
            <select required name="colaboradores" aria-label="Número de colaboradores" defaultValue="" className={`${fieldCls} sm:col-span-2`}>
              <option value="" disabled>Número de colaboradores</option>
              <option>1 a 10</option>
              <option>11 a 50</option>
              <option>51 a 200</option>
              <option>201 a 500</option>
              <option>Mais de 500</option>
            </select>
            <select required name="app" aria-label="Qual app mais interessa" defaultValue="" className={`${fieldCls} sm:col-span-2`}>
              <option value="" disabled>Qual app mais interessa</option>
              <option>MyDesk</option>
              <option>MyClient</option>
              <option>MyEngage</option>
              <option>MyTalents</option>
              <option>Mais de um</option>
            </select>
            <button
              type="submit"
              className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-(image:--gradient-brand) px-7 py-4 font-semibold text-primary-foreground shadow-(--shadow-brand) transition hover:-translate-y-0.5 sm:col-span-2"
            >
              Falar com um especialista
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </button>
            {sent && (
              <p className="text-center text-sm text-muted-foreground sm:col-span-2">
                Obrigado! Em breve entraremos em contato.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <img src={logoColor.url} alt="Run2biz" loading="lazy" className="h-9 w-auto" />
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Run2biz. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="min-h-screen bg-background font-sans">
      <Header />
      <Hero />
      <Clients />
      <Pains />
      <Solution />
      <Benefits />
      <Steps />
      <LeadForm />
      <Footer />
    </main>
  );
}
