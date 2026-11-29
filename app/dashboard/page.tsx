"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  ChartNoAxesCombined,
  Check,
  CircleDot,
  GitBranch,
  Layers3,
  Network,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

const COLORS = {
  bg: "#14110D",
  surface: "#1B1712",
  raised: "#2A241B",
  text: "#ECE4D8",
  muted: "#8F8676",
  copper: "#C97C3E",
  blue: "#7C93A6",
  green: "#7FA382",
};

const principles = [
  {
    number: "01",
    title: "Signals",
    description:
      "Understand what is happening across a system. Events, activity and changing conditions become meaningful inputs instead of isolated records.",
    icon: Activity,
    color: COLORS.copper,
  },
  {
    number: "02",
    title: "Context",
    description:
      "Interpret those signals in relation to the people, history, state and constraints surrounding them. A signal matters because of its context.",
    icon: BrainCircuit,
    color: COLORS.blue,
  },
  {
    number: "03",
    title: "Decisions",
    description:
      "Evaluate what the system should do next. Decisions are shaped by evidence, objectives and the conditions of the moment.",
    icon: GitBranch,
    color: COLORS.green,
  },
  {
    number: "04",
    title: "Action",
    description:
      "Move from understanding to useful action, then observe the outcome. The system can learn from what happened and adapt its next response.",
    icon: Zap,
    color: COLORS.copper,
  },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reduced ? 0.2 : 0.75,
        delay: reduced ? 0 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({
  children,
  index,
}: {
  children: React.ReactNode;
  index?: string;
}) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F8676]">
      <span className="h-px w-7 bg-[#C97C3E]" />
      {index ? <span className="text-[#C97C3E]">{index}</span> : null}
      <span>{children}</span>
    </div>
  );
}

function GridBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.24]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(236,228,216,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(236,228,216,0.035) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        maskImage: "linear-gradient(to bottom, black, transparent 88%)",
        WebkitMaskImage: "linear-gradient(to bottom, black, transparent 88%)",
      }}
    />
  );
}

function DecisionArchitecture() {
  const nodes = [
    { label: "LIVE SIGNALS", detail: "Events · Activity", icon: Activity, color: COLORS.copper },
    { label: "CONTEXT", detail: "State · History", icon: Layers3, color: COLORS.blue },
    { label: "EVALUATION", detail: "Evidence · Intent", icon: BrainCircuit, color: COLORS.green },
    { label: "ACTION", detail: "Response · Outcome", icon: Zap, color: COLORS.copper },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#393126] bg-[#19150F]/90 p-5 shadow-[0_30px_100px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-7">
      <div className="mb-7 flex items-center justify-between border-b border-[#332B21] pb-4">
        <div className="flex items-center gap-2.5">
          <Network className="h-4 w-4 text-[#C97C3E]" />
          <span className="text-[10px] font-semibold tracking-[0.15em] text-[#B9AD9D]">ADAPTIVE SYSTEM MODEL</span>
        </div>
        <span className="rounded-full border border-[#3C3327] px-2.5 py-1 text-[9px] tracking-wider text-[#8F8676]">OVERVIEW</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-[1fr_28px_1fr_28px_1fr_28px_1fr] sm:items-center">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="contents">
              <div className="rounded-xl border border-[#393126] bg-[#211B14] p-3.5 sm:min-h-[126px] sm:p-4">
                <div className="mb-5 flex h-8 w-8 items-center justify-center rounded-lg border border-[#4A3B2B] bg-[#2B2118]">
                  <Icon className="h-4 w-4" style={{ color: node.color }} />
                </div>
                <p className="text-[9px] font-semibold tracking-[0.13em] text-[#D8CDBE]">{node.label}</p>
                <p className="mt-1 text-[10px] text-[#817768]">{node.detail}</p>
              </div>
              {index < nodes.length - 1 ? (
                <div className="flex justify-center py-1 text-[#6F5A43] sm:py-0">
                  <ArrowRight className="h-4 w-4 rotate-90 sm:rotate-0" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#332B21] pt-4">
        <span className="text-[9px] uppercase tracking-[0.14em] text-[#756B5E]">Observe → Interpret → Decide → Learn</span>
        <span className="flex items-center gap-2 text-[9px] text-[#8F8676]"><span className="h-1.5 w-1.5 rounded-full bg-[#7FA382]" /> CONTEXT-AWARE BY DESIGN</span>
      </div>
    </div>
  );
}

function PrincipleRow({
  item,
  index,
}: {
  item: (typeof principles)[number];
  index: number;
}) {
  const Icon = item.icon;
  return (
    <Reveal delay={index * 0.06}>
      <div className="group grid gap-4 border-t border-[#30291F] py-7 sm:grid-cols-[64px_1fr_1.1fr] sm:items-start sm:gap-7 sm:py-9">
        <span className="pt-1 font-mono text-xs text-[#62594E]">{item.number}</span>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#393126] bg-[#1D1812]">
            <Icon className="h-4 w-4" style={{ color: item.color }} />
          </span>
          <h3 className="text-xl font-medium tracking-[-0.035em] text-[#ECE4D8]">{item.title}</h3>
        </div>
        <p className="max-w-xl text-sm leading-7 text-[#8F8676]">{item.description}</p>
      </div>
    </Reveal>
  );
}

function RedenGlassCard() {
  return (
    <div className="relative mx-auto max-w-[1040px]">
      <div aria-hidden="true" className="absolute -inset-10 rounded-[36px] bg-[#C97C3E]/[0.07] blur-[80px]" />
      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.13] bg-[linear-gradient(135deg,rgba(255,255,255,0.105),rgba(255,255,255,0.025)_48%,rgba(201,124,62,0.055))] p-5 shadow-[0_35px_120px_rgba(0,0,0,0.48)] backdrop-blur-2xl sm:p-9">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_5%,rgba(201,124,62,0.12),transparent_34%)]" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C97C3E]/30 bg-[#C97C3E]/10">
                <CircleDot className="h-4 w-4 text-[#C97C3E]" />
              </span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.15em] text-[#ECE4D8]">PRETHIM / PRODUCT 001</p>
                <p className="mt-1 text-[9px] tracking-wider text-[#8F8676]">FIRST PRODUCT IN THE ECOSYSTEM</p>
              </div>
            </div>
            <span className="rounded-full border border-[#7FA382]/25 bg-[#7FA382]/[0.08] px-3 py-1.5 text-[9px] tracking-[0.12em] text-[#A6BEA3]">INTRODUCING REDEN</span>
          </div>

          <div className="grid gap-9 py-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:py-10">
            <div>
              <Image
                src="/reden-logo.png"
                alt="REDEN"
                width={500}
                height={140}
                className="h-auto w-[190px] object-contain object-left sm:w-[245px]"
              />
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.17em] text-[#C97C3E]">Adaptive commerce intelligence</p>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#B4A999]">
                REDEN is PRETHIM’s first product: an intelligent commerce layer that helps online stores understand shopper activity, interpret intent and respond with better-timed decisions.
              </p>
              <Link href="/reden" className="group mt-7 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#ECE4D8] transition-colors hover:text-[#C97C3E]">
                Explore REDEN <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#15110D]/75 p-4 backdrop-blur-xl sm:p-5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold tracking-[0.14em] text-[#A99E8E]">COMMERCE INTELLIGENCE</span>
                <span className="flex items-center gap-1.5 text-[9px] text-[#7FA382]"><span className="h-1.5 w-1.5 rounded-full bg-[#7FA382]" /> ACTIVE LAYER</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { label: "SIGNALS", value: "Activity", icon: Activity },
                  { label: "INTENT", value: "Context", icon: BrainCircuit },
                  { label: "RESPONSE", value: "Action", icon: Zap },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-xl border border-[#393126] bg-[#211B14] p-3">
                      <Icon className="h-4 w-4 text-[#C97C3E]" />
                      <p className="mt-4 text-[8px] tracking-[0.12em] text-[#7E7467]">{item.label}</p>
                      <p className="mt-1 text-xs text-[#D9CDBD]">{item.value}</p>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 rounded-xl border border-[#393126] bg-[#211B14] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-[#A99E8E]">Decision flow</span>
                  <ChartNoAxesCombined className="h-3.5 w-3.5 text-[#C97C3E]" />
                </div>
                <div className="mt-4 flex h-12 items-end gap-1.5">
                  {[28, 43, 35, 56, 45, 72, 59, 88, 65, 96, 77, 100, 70, 86, 61, 92].map((height, i) => (
                    <span key={i} className="flex-1 rounded-t-[2px] bg-[#C97C3E]/70" style={{ height: height + "%" }} />
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-[#393126] pt-3 text-[9px] text-[#8F8676]">
                  <Check className="h-3 w-3 text-[#7FA382]" />
                  From shopper signals to informed action
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const reduced = useReducedMotion();

  return (
    <main className="min-h-screen overflow-hidden bg-[#14110D] text-[#ECE4D8] selection:bg-[#C97C3E]/30 selection:text-[#ECE4D8]">
      <div className="relative isolate">
        <GridBackdrop />
        <div aria-hidden="true" className="pointer-events-none absolute -top-64 left-1/2 -z-10 h-[650px] w-[900px] -translate-x-1/2 rounded-full bg-[#C97C3E]/[0.055] blur-[150px]" />

        <header className="sticky top-0 z-50 border-b border-[#2A241B] bg-[#14110D]/85 backdrop-blur-2xl">
          <div className="mx-auto flex h-[70px] max-w-[1200px] items-center justify-between px-5 sm:px-8 lg:px-10">
            <Link href="/" aria-label="PRETHIM home" className="flex items-center gap-3">
              <Image src="/prethim-watermark.png" alt="PRETHIM" width={150} height={42} priority className="h-auto w-[112px] object-contain object-left" />
            </Link>
            <nav aria-label="Primary navigation" className="flex items-center gap-5 sm:gap-8">
              <Link href="#infrastructure" className="hidden text-xs text-[#8F8676] transition-colors hover:text-[#ECE4D8] sm:block">Infrastructure</Link>
              <Link href="#reden" className="hidden text-xs text-[#8F8676] transition-colors hover:text-[#ECE4D8] sm:block">First product</Link>
              <Link href="/docs" className="hidden text-xs text-[#8F8676] transition-colors hover:text-[#ECE4D8] sm:block">Documentation</Link>
              <Link href="/reden" className="inline-flex h-9 items-center gap-2 border border-[#3A3024] px-3.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#ECE4D8] transition-colors hover:border-[#C97C3E]/60 hover:text-[#C97C3E]">
                REDEN <ArrowUpRight className="h-3 w-3" />
              </Link>
            </nav>
          </div>
        </header>

        <section className="relative mx-auto flex min-h-[calc(100svh-70px)] max-w-[1200px] items-center px-5 py-24 sm:px-8 sm:py-28 lg:px-10">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div className="relative z-10">
              <Reveal>
                <Eyebrow>Adaptive Decision Infrastructure</Eyebrow>
              </Reveal>
              <motion.h1
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0.2 : 0.9, ease: EASE }}
                className="mt-8 max-w-[760px] text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.065em] text-[#ECE4D8] sm:text-6xl lg:text-[5.4rem]"
              >
                Technology should know <span className="text-[#C97C3E]">what to do next.</span>
              </motion.h1>
              <Reveal delay={0.12}>
                <p className="mt-8 max-w-[520px] text-base leading-8 text-[#8F8676] sm:text-lg sm:leading-9">
                  PRETHIM builds adaptive decision infrastructure for software — helping applications move beyond collecting information to understanding context, evaluating possibilities and taking meaningful action.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-9 flex flex-wrap items-center gap-5">
                <Link href="#infrastructure" className="group inline-flex h-11 items-center gap-3 bg-[#C97C3E] px-5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#17110C] transition-colors hover:bg-[#D88A4D]">
                  Explore our approach <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                </Link>
                <span className="text-[10px] tracking-[0.1em] text-[#71685D]">BUILT FOR SOFTWARE THAT ADAPTS</span>
              </Reveal>
            </div>

            <Reveal delay={0.18} className="relative">
              <div className="absolute -inset-8 rounded-full bg-[#C97C3E]/[0.045] blur-[70px]" />
              <DecisionArchitecture />
              <div className="mt-3 flex items-center justify-between px-1 text-[9px] tracking-[0.12em] text-[#62594E]">
                <span>PRETHIM / DECISION MODEL</span>
                <span>01 — 04</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-y border-[#2A241B] bg-[#17130F]/80">
          <div className="mx-auto grid max-w-[1200px] gap-5 px-5 py-7 sm:grid-cols-3 sm:px-8 lg:px-10">
            {[
              { label: "AWARENESS", value: "Read the signals", icon: Activity },
              { label: "UNDERSTANDING", value: "Interpret context", icon: BrainCircuit },
              { label: "INTELLIGENCE", value: "Choose what happens next", icon: Workflow },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.label} delay={index * 0.06}>
                  <div className="flex items-center gap-3 sm:justify-center">
                    <Icon className="h-4 w-4 text-[#C97C3E]" />
                    <div>
                      <p className="text-[9px] font-semibold tracking-[0.15em] text-[#71685D]">{item.label}</p>
                      <p className="mt-1 text-xs text-[#C9BEAE]">{item.value}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="infrastructure" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36 lg:px-10 lg:py-40">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <Reveal>
              <div className="lg:sticky lg:top-32">
                <Eyebrow index="01">The infrastructure</Eyebrow>
                <h2 className="mt-7 max-w-[480px] text-4xl font-medium leading-[1.04] tracking-[-0.05em] text-[#ECE4D8] sm:text-5xl lg:text-[3.8rem]">
                  A decision layer between information and action.
                </h2>
                <p className="mt-7 max-w-md text-sm leading-8 text-[#8F8676]">
                  Most software can record events and execute instructions. PRETHIM is focused on the layer that helps software interpret what those events mean and determine an appropriate response.
                </p>
              </div>
            </Reveal>
            <div>{principles.map((item, index) => <PrincipleRow key={item.number} item={item} index={index} />)}<div className="border-t border-[#30291F]" /></div>
          </div>
        </section>

        <section className="border-y border-[#2A241B] bg-[#19150F]">
          <div className="mx-auto max-w-[1200px] px-5 py-28 sm:px-8 sm:py-36 lg:px-10 lg:py-40">
            <div className="grid gap-14 lg:grid-cols-[0.55fr_1.45fr] lg:gap-24">
              <Reveal><Eyebrow index="02">Why PRETHIM</Eyebrow></Reveal>
              <Reveal delay={0.08}>
                <h2 className="max-w-[850px] text-[2.55rem] font-medium leading-[1.06] tracking-[-0.05em] text-[#ECE4D8] sm:text-5xl lg:text-[4.2rem]">
                  The world changes. Software should be able to <span className="text-[#C97C3E]">respond intelligently.</span>
                </h2>
                <p className="mt-9 max-w-[660px] text-base leading-8 text-[#8F8676]">
                  Real environments are dynamic. People change their minds, systems receive new information and conditions shift while an application is running. Fixed rules and disconnected tools can struggle to keep up.
                </p>
                <p className="mt-5 max-w-[660px] text-base leading-8 text-[#8F8676]">
                  PRETHIM exists to make adaptive decision-making a practical part of technology: infrastructure that helps products interpret changing conditions, make evidence-aware decisions and improve through outcomes.
                </p>
              </Reveal>
            </div>

            <div className="mt-20 grid gap-3 sm:grid-cols-3">
              {[
                { title: "Context over isolated data", text: "Information becomes more useful when it is understood in relation to what is happening around it.", icon: Layers3 },
                { title: "Decisions with evidence", text: "Responses should be grounded in available signals, objectives and constraints.", icon: ShieldCheck },
                { title: "Learning through outcomes", text: "A decision is not the end of the process. Its result can inform what happens next.", icon: ChartNoAxesCombined },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 0.07}>
                    <div className="h-full border border-[#332B21] bg-[#1D1812] p-6 sm:p-7">
                      <Icon className="h-5 w-5 text-[#C97C3E]" />
                      <h3 className="mt-8 text-base font-medium tracking-[-0.02em] text-[#E5DCCF]">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#8F8676]">{item.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-20">
              <div className="flex flex-col gap-5 border-t border-[#393126] pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-sm leading-7 text-[#8F8676]">One infrastructure philosophy. Room to solve different problems across technology.</p>
                <span className="text-[9px] font-semibold tracking-[0.16em] text-[#746A5E]">ADAPTIVE DECISION INFRASTRUCTURE</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="reden" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36 lg:px-10 lg:py-40">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow index="03">The first product</Eyebrow>
              <h2 className="mt-6 text-4xl font-medium tracking-[-0.05em] text-[#ECE4D8] sm:text-5xl">The first expression of PRETHIM.</h2>
            </div>
            <span className="text-[9px] font-semibold tracking-[0.14em] text-[#746A5E]">PRODUCT 001 / REDEN</span>
          </Reveal>
          <Reveal delay={0.08}><RedenGlassCard /></Reveal>
          <Reveal delay={0.12} className="mx-auto mt-10 grid max-w-[1040px] gap-8 sm:grid-cols-[1fr_1fr] sm:items-start">
            <h3 className="max-w-md text-2xl font-medium leading-tight tracking-[-0.04em] text-[#ECE4D8]">Built for commerce that needs more than reports.</h3>
            <p className="text-sm leading-8 text-[#8F8676]">
              REDEN applies PRETHIM’s decision philosophy to digital commerce. It helps merchants understand what is happening in their stores, investigate shopper behaviour and identify useful next steps. It is the first product in a broader infrastructure vision — not the boundary of what PRETHIM can build.
            </p>
          </Reveal>
        </section>

        <section className="border-t border-[#2A241B] bg-[#17130F]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-end lg:justify-between lg:px-10">
            <Reveal>
              <Eyebrow index="04">What comes next</Eyebrow>
              <h2 className="mt-6 max-w-[650px] text-4xl font-medium leading-[1.04] tracking-[-0.05em] text-[#ECE4D8] sm:text-5xl">
                REDEN is the beginning. <span className="text-[#C97C3E]">The infrastructure goes further.</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-8 text-[#8F8676]">
                PRETHIM is being built as a foundation for products that bring adaptive decision-making into different areas of technology. More products will follow as those problems are understood and solved.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/docs" className="group inline-flex h-11 shrink-0 items-center gap-3 border border-[#3A3024] px-5 text-[10px] font-semibold uppercase tracking-[0.11em] text-[#ECE4D8] transition-colors hover:border-[#C97C3E]/60 hover:text-[#C97C3E]">
                Explore PRETHIM <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </section>

        <footer className="border-t border-[#2A241B]">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
            <div>
              <Image src="/prethim-watermark.png" alt="PRETHIM" width={150} height={42} className="h-auto w-[112px] object-contain object-left" />
              <p className="mt-3 text-[10px] tracking-wide text-[#71685D]">ADAPTIVE DECISION INFRASTRUCTURE.</p>
            </div>
            <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-xs text-[#817768]">
              <Link href="/docs" className="transition-colors hover:text-[#ECE4D8]">Documentation</Link>
              <Link href="/reden" className="transition-colors hover:text-[#ECE4D8]">REDEN</Link>
              <Link href="/privacy" className="transition-colors hover:text-[#ECE4D8]">Privacy</Link>
              <Link href="/terms" className="transition-colors hover:text-[#ECE4D8]">Terms</Link>
            </nav>
          </div>
        </footer>
      </div>
    </main>
  );
}
