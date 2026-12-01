"use client";

import type React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MoveUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function Fade({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: 0, y: reduce ? 0 : 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: reduce ? 0.01 : 0.8, delay, ease }}>{children}</motion.div>;
}

function Ghost({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span aria-hidden="true" className={`pointer-events-none absolute select-none font-semibold leading-none tracking-[-0.09em] text-[#ECE4D8] opacity-[0.035] ${className}`}>{children}</span>;
}

function ActionLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="group inline-flex items-center gap-2 border border-[#3A3025] bg-[#ECE4D8] px-5 py-3 text-xs font-semibold text-[#14110D] transition-colors hover:bg-[#C97C3E]">{children}<ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>;
}

const steps = [
  { n: "01", title: "Observe", copy: "Collect the signals that reveal what is happening—not just what was recorded.", detail: "Signals · Events · Context" },
  { n: "02", title: "Evaluate", copy: "Put behaviour into context. Determine what the moment means and what deserves a response.", detail: "Intent · Conditions · Decisions" },
  { n: "03", title: "Respond", copy: "Take the appropriate action through the systems already in place.", detail: "Action · Orchestration · Timing" },
  { n: "04", title: "Adapt", copy: "Measure what followed. Let outcomes inform the decisions that come next.", detail: "Outcomes · Feedback · Learning" },
];

export default function HomePage() {
  const reduce = useReducedMotion();
  return <main className="prethim-page min-h-screen overflow-hidden bg-[#14110D] text-[#ECE4D8]">
    <header className="relative z-20 border-b border-[#29231C]">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="PRETHIM home" className="flex items-center"><Image src="/icon.png" alt="PRETHIM" width={32} height={32} priority /></Link>
        <nav className="hidden items-center gap-8 text-sm text-[#A69B8B] md:flex"><Link className="hover:text-white" href="#platform">Platform</Link><Link className="hover:text-white" href="#method">Method</Link><Link className="hover:text-white" href="#reden">REDEN</Link><Link className="hover:text-white" href="/docs">Documentation</Link></nav>
        <div className="flex items-center gap-4"><Link href="/signin" className="hidden text-sm text-[#A69B8B] hover:text-white sm:block">Sign in</Link><Link href="/signin" className="inline-flex items-center gap-2 border border-[#514333] px-4 py-2.5 text-xs font-medium hover:border-[#C97C3E]">Get started <ArrowUpRight size={14}/></Link></div>
      </div>
    </header>

    <section className="relative mx-auto max-w-[1320px] px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32 lg:px-12 lg:pt-40">
      <Ghost className="-right-10 top-8 text-[19rem] sm:text-[29rem] lg:top-0 lg:text-[38rem]">01</Ghost>
      <div className="relative grid gap-16 lg:grid-cols-[1fr_0.85fr] lg:items-end">
        <div className="max-w-[850px]">
          <Fade><p className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.19em] text-[#C97C3E]"><span className="h-px w-8 bg-[#C97C3E]"/>Adaptive Decision Infrastructure</p></Fade>
          <Fade delay={0.08}><h1 className="text-[clamp(3.5rem,9.5vw,8.8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">Software should<br/>know what<br/><span className="text-[#847969]">happens next.</span></h1></Fade>
          <Fade delay={0.2}><p className="mt-9 max-w-xl text-base leading-8 text-[#A69B8B] sm:text-lg">We build infrastructure that helps software understand changing conditions, make decisions and adapt through outcomes.</p></Fade>
          <Fade delay={0.28} className="mt-9 flex flex-wrap items-center gap-5"><ActionLink href="/signin">Explore PRETHIM</ActionLink><Link href="#platform" className="group inline-flex items-center gap-2 text-sm text-[#A69B8B] hover:text-[#ECE4D8]">Discover the platform <ArrowRight size={15} className="transition-transform group-hover:translate-x-1"/></Link></Fade>
        </div>
        <Fade delay={0.3} className="relative lg:mb-4">
          <div className="relative overflow-hidden border border-[#342B22] bg-[#1B1712] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-[#342B22] pb-4"><div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#7FA382]"/><span className="text-xs text-[#A69B8B]">Decision cycle</span></div><span className="text-[10px] tracking-[0.16em] text-[#71685B]">LIVE SYSTEM</span></div>
            <div className="relative py-8 sm:py-12">
              <div className="absolute bottom-10 left-[22px] top-10 w-px bg-[#3A3025] sm:left-[26px]"/>
              {steps.slice(0,3).map((s,i)=><motion.div key={s.n} initial={{opacity:0,x:reduce?0:12}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:0.35+i*0.12,duration:0.65,ease}} className="relative mb-5 flex gap-5 last:mb-0">
                <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center border border-[#44372A] bg-[#1B1712] text-xs text-[#C97C3E]">{s.n}</span><div className="flex-1 border border-[#342B22] bg-[#211B15] p-4"><div className="flex items-center justify-between"><h3 className="font-medium">{s.title}</h3><span className="text-[10px] text-[#71685B]">{i===0?"INPUT":i===1?"PROCESS":"OUTPUT"}</span></div><p className="mt-2 text-sm leading-6 text-[#A69B8B]">{s.copy}</p></div></motion.div>)}
            </div>
            <div className="flex items-center justify-between border-t border-[#342B22] pt-4 text-[10px] uppercase tracking-[0.14em] text-[#71685B]"><span>Signals → decisions → outcomes</span><span className="text-[#7FA382]">Adaptive</span></div>
          </div>
          <p className="mt-3 text-right text-[10px] tracking-[0.13em] text-[#71685B]">A DIFFERENT KIND OF SOFTWARE FOUNDATION</p>
        </Fade>
      </div>
    </section>

    <section id="platform" className="relative border-y border-[#29231C] bg-[#181410]">
      <Ghost className="-left-5 top-1/2 -translate-y-1/2 text-[17rem] sm:text-[27rem]">02</Ghost>
      <div className="relative mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-28">
          <Fade><p className="text-xs uppercase tracking-[0.17em] text-[#C97C3E]">Our premise</p><p className="mt-5 text-sm leading-7 text-[#71685B]">The next layer of software</p></Fade>
          <Fade delay={0.08}><h2 className="max-w-4xl text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.97] tracking-[-0.06em]">Most systems store what happened.<br/><span className="text-[#847969]">We build for what happens next.</span></h2><p className="mt-8 max-w-2xl text-base leading-8 text-[#A69B8B]">Traditional software waits for instructions. Adaptive systems read the situation, evaluate possibilities and respond with context. PRETHIM is the decision layer beneath that shift.</p></Fade>
        </div>
      </div>
    </section>

    <section id="method" className="relative mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <Ghost className="-right-8 top-16 text-[18rem] sm:text-[28rem]">03</Ghost>
      <Fade className="relative mb-16 max-w-3xl"><p className="text-xs uppercase tracking-[0.17em] text-[#C97C3E]">The adaptive loop</p><h2 className="mt-6 text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.94] tracking-[-0.065em]">A system that<br/>keeps learning.</h2><p className="mt-7 max-w-xl text-base leading-8 text-[#A69B8B]">A decision is not the end of a process. It is a step in a system that observes, evaluates, acts and learns.</p></Fade>
      <div className="relative">
        <div className="absolute bottom-0 left-[22px] top-0 hidden w-px bg-[#3A3025] md:block"/>
        {steps.map((step,i)=><Fade key={step.n} delay={i*0.06}><div className="group relative grid gap-5 border-t border-[#342B22] py-9 md:grid-cols-[90px_1fr_0.7fr] md:gap-10 md:py-12"><div className="relative z-10 flex h-11 w-11 items-center justify-center border border-[#44372A] bg-[#14110D] text-xs text-[#C97C3E] md:ml-0">{step.n}</div><h3 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">{step.title}</h3><div><p className="max-w-lg text-sm leading-7 text-[#A69B8B]">{step.copy}</p><p className="mt-4 text-[10px] uppercase tracking-[0.14em] text-[#71685B]">{step.detail}</p></div></div></Fade>)}
      </div>
    </section>

    <section id="reden" className="relative border-y border-[#29231C] bg-[#181410]">
      <Ghost className="-right-12 top-1/2 -translate-y-1/2 text-[19rem] sm:text-[30rem]">04</Ghost>
      <div className="relative mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Fade><p className="text-xs uppercase tracking-[0.17em] text-[#C97C3E]">First product · REDEN</p><h2 className="mt-6 text-[clamp(3.4rem,8vw,7rem)] font-semibold leading-[0.9] tracking-[-0.07em]">Adaptive<br/>commerce.</h2><p className="mt-8 max-w-xl text-base leading-8 text-[#A69B8B]">REDEN brings adaptive decision-making into commerce—understanding shopper behaviour, helping merchants respond to moments that matter and learning from what follows.</p><Link href="/reden" className="group mt-8 inline-flex items-center gap-3 text-sm text-[#ECE4D8]">Explore REDEN <ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></Link></Fade>
          <Fade delay={0.1}><div className="relative overflow-hidden border border-[#342B22] bg-[#211B15] p-3 sm:p-5"><Image src="/reden-page.png" alt="REDEN adaptive commerce interface" width={1800} height={1100} className="h-auto w-full" /><div className="mt-4 flex items-center justify-between border-t border-[#342B22] pt-4 text-[10px] tracking-[0.14em] text-[#71685B]"><span>REDEN BY PRETHIM</span><span>COMMERCE INTELLIGENCE</span></div></div></Fade>
        </div>
      </div>
    </section>

    <section className="relative mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
      <Ghost className="-left-8 top-10 text-[17rem] sm:text-[26rem]">05</Ghost>
      <Fade className="relative grid gap-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-24"><div><p className="text-xs uppercase tracking-[0.17em] text-[#C97C3E]">The belief</p><p className="mt-5 text-sm text-[#71685B]">Infrastructure for the next era</p></div><div><h2 className="text-[clamp(3rem,7vw,6rem)] font-medium leading-[0.94] tracking-[-0.065em]">Adaptation should be built in.</h2><p className="mt-8 max-w-2xl text-base leading-8 text-[#A69B8B]">We believe the most useful software will not only execute. It will continuously understand its environment, make considered decisions and improve its response.</p></div></Fade>
    </section>

    <section className="border-t border-[#29231C]">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-12 lg:py-40">
        <Ghost className="-right-12 bottom-0 text-[17rem] sm:text-[27rem]">06</Ghost>
        <Fade className="relative max-w-4xl"><p className="text-xs uppercase tracking-[0.17em] text-[#C97C3E]">Build with PRETHIM</p><h2 className="mt-7 text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.07em]">Give your software<br/>a next move.</h2><p className="mt-8 max-w-xl text-base leading-8 text-[#A69B8B]">Explore the infrastructure, connect a product and build systems that can adapt.</p><div className="mt-9 flex flex-wrap gap-4"><ActionLink href="/signin">Get started</ActionLink><Link href="/docs" className="inline-flex items-center gap-2 border border-[#3A3025] px-5 py-3 text-xs text-[#A69B8B] hover:text-white">Read documentation <MoveUpRight size={14}/></Link></div></Fade>
      </div>
    </section>

    <footer className="border-t border-[#29231C]">
      <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center lg:px-12"><div><Link href="/" aria-label="PRETHIM home"><Image src="/prethim-watermark.png" alt="PRETHIM" width={140} height={40} className="h-auto w-28 object-contain object-left"/></Link><p className="mt-3 text-xs text-[#71685B]">Adaptive Decision Infrastructure.</p></div><nav className="flex flex-wrap gap-6 text-xs text-[#71685B]"><Link href="/docs" className="hover:text-white">Documentation</Link><Link href="/signin" className="hover:text-white">Sign in</Link><Link href="/privacy" className="hover:text-white">Privacy</Link><Link href="/terms" className="hover:text-white">Terms</Link><span>© 2026 PRETHIM</span></nav></div>
    </footer>
  </main>;
}
