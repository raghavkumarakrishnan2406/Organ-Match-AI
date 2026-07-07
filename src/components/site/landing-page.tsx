"use client";

import { motion } from "framer-motion";
import {
  ArrowUp,
  BarChart3,
  ChevronRight,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import {
  algorithms,
  benefits,
  caseStudies,
  checks,
  faqs,
  features,
  heroIcon,
  problemCards,
  proofStats,
  solutionSteps,
  testimonials,
  timeline,
  trustSignals,
} from "@/lib/content";
import { AnimatedCounter } from "./animated-counter";
import { GraphVisualization } from "./graph-visualization";
import { Header } from "./header";
import { IntakeForm } from "./intake-form";

const CheckIcon = checks;
const HeroIcon = heroIcon;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.65 }}
      className="mx-auto max-w-3xl text-center"
    >
      <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-[#EAE0CF]/70">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-[#EAE0CF]/68 sm:text-lg">{copy}</p>
    </motion.div>
  );
}

function GlassCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/[0.045] shadow-2xl shadow-black/20 backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  );
}

function HeroIllustration() {
  return (
    <GlassCard className="relative overflow-hidden p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(244,114,182,0.18),transparent_28%),radial-gradient(circle_at_85%_20%,rgba(16,185,129,0.16),transparent_30%)]" />
      <div className="relative grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
        <div className="flex min-h-56 flex-col justify-between rounded-3xl border border-white/10 bg-[#111844]/60 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#EAE0CF]/56">Organ Viability</span>
            <HeartPulse className="size-5 text-rose-200" aria-hidden="true" />
          </div>
          <div className="grid place-items-center py-8">
            <div className="relative grid size-32 place-items-center rounded-full border border-rose-200/20 bg-rose-300/10">
              <motion.div
                className="absolute inset-3 rounded-full border border-rose-200/25"
                animate={{ scale: [1, 1.1, 1], opacity: [0.7, 0.25, 0.7] }}
                transition={{ duration: 2.6, repeat: Infinity }}
              />
              <HeroIcon className="size-16 text-rose-100" aria-hidden="true" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            {["ABO", "HLA", "ETA"].map((item) => (
              <span key={item} className="rounded-xl border border-white/10 bg-white/[0.06] px-2 py-2 font-bold text-[#EAE0CF]/72">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-3xl border border-white/10 bg-[#050816]/68 p-5">
          {[
            ["Recipient A", "97%", "bg-emerald-300"],
            ["Recipient B", "91%", "bg-[#EAE0CF]"],
            ["Recipient C", "84%", "bg-[#7288AE]"],
          ].map(([name, score, color]) => (
            <div key={name} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-bold text-white">{name}</span>
                <span className="font-extrabold text-[#EAE0CF]">{score}</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className={`h-full rounded-full ${color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: score }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2 }}
                />
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 p-4 text-sm font-semibold text-emerald-100">
            Cross-donation cycle discovered across 3 hospitals
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export function LandingPage() {
  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#050816] text-white">
      <Header />
      <main>
        <section className="relative isolate overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(114,136,174,0.26),transparent_28%),radial-gradient(circle_at_78%_10%,rgba(234,224,207,0.14),transparent_30%),linear-gradient(135deg,#050816_0%,#111844_52%,#080B21_100%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.75 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAE0CF]/18 bg-[#EAE0CF]/8 px-4 py-2 text-sm font-bold text-[#EAE0CF] shadow-lg shadow-black/20">
                <Sparkles className="size-4" aria-hidden="true" />
                DAA-powered transplant intelligence
              </div>
              <h1 className="mt-7 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl xl:text-6xl">
                Saving Lives Through Intelligent Organ Matching
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#EAE0CF]/74 sm:text-lg">
                Real-time donor-recipient matching powered by advanced graph algorithms and optimization techniques.
              </p>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="#solution"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE0CF] px-6 py-4 text-sm font-extrabold text-[#111844] shadow-xl shadow-[#EAE0CF]/10 transition hover:-translate-y-1 hover:bg-white"
                >
                  Explore the Matching System
                  <ChevronRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#algorithms"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-6 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:border-[#EAE0CF]/50 hover:bg-white/8"
                >
                  View Algorithm Demo
                </Link>
              </div>
              <div className="mt-7 grid max-w-xl grid-cols-3 gap-3">
                {["Real-time", "Auditable", "Route-aware"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-[#EAE0CF]/68">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="space-y-5">
              <GraphVisualization />
              <HeroIllustration />
            </div>
          </div>
        </section>

        <section id="problem" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="The Problem"
              title="Organ allocation is urgent, complex, and too often fragmented"
              copy="Clinical teams need to evaluate compatibility, geography, urgency, and logistics in a compressed time window. Manual processes can leave life-saving opportunities hidden."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {problemCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <motion.article
                    key={card.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="group rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/20 transition hover:-translate-y-2 hover:border-[#EAE0CF]/30 hover:bg-white/[0.07]"
                  >
                    <Icon className="size-8 text-[#EAE0CF]" aria-hidden="true" />
                    <p className="mt-8 text-4xl font-extrabold text-white">{card.stat}</p>
                    <h3 className="mt-4 text-xl font-extrabold text-white">{card.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#EAE0CF]/64">{card.copy}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="solution" className="relative px-5 py-24 sm:px-6 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-[#111844]/35" />
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="The Solution"
              title="A real-time graph engine for transplant coordination"
              copy="OrganMatch AI converts clinical and logistics data into an optimized decision graph, producing fast, explainable, and operationally useful match recommendations."
            />
            <div className="mt-16 grid gap-4 lg:grid-cols-5">
              {solutionSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <motion.article
                    key={step.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    className="relative rounded-3xl border border-white/10 bg-[#050816]/55 p-6 backdrop-blur transition hover:-translate-y-2 hover:border-[#7288AE]/50"
                  >
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#7288AE]/15 text-[#EAE0CF]">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.24em] text-[#7288AE]">Step {index + 1}</p>
                    <h3 className="mt-3 text-lg font-extrabold text-white">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#EAE0CF]/62">{step.copy}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="algorithms" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Algorithms"
              title="DAA concepts powering safer allocation decisions"
              copy="Each algorithm has a focused role, from discovering paths and cycles to maximizing matches and translating allocation into transport action."
            />
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              {algorithms.map((algorithm, index) => {
                const Icon = algorithm.icon;

                return (
                  <motion.article
                    key={algorithm.name}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                    whileHover={{ y: -8 }}
                    className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 transition hover:border-[#EAE0CF]/35 hover:bg-[#111844]/80"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Icon className="size-7 text-[#EAE0CF]" aria-hidden="true" />
                      <span className="rounded-full bg-[#7288AE]/16 px-3 py-1 text-xs font-extrabold text-[#EAE0CF]">
                        {algorithm.complexity}
                      </span>
                    </div>
                    <h3 className="mt-8 text-xl font-extrabold text-white">{algorithm.name}</h3>
                    <p className="mt-4 text-sm font-bold text-[#EAE0CF]/82">Purpose</p>
                    <p className="mt-2 text-sm leading-7 text-[#EAE0CF]/62">{algorithm.purpose}</p>
                    <p className="mt-5 text-sm font-bold text-[#EAE0CF]/82">Benefit</p>
                    <p className="mt-2 text-sm leading-7 text-[#EAE0CF]/62">{algorithm.benefit}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Features"
              title="Everything a transplant network needs to move faster"
              copy="The platform brings registration, matching, transport intelligence, and analytics into one high-trust operating layer."
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div key={feature.title} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-[#7288AE]/45">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#EAE0CF]/10 text-[#EAE0CF]">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-extrabold text-white">{feature.title}</h3>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-4">
            {proofStats.map((stat) => (
              <GlassCard key={stat.label} className="p-7 text-center">
                <p className="text-4xl font-extrabold text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-[#EAE0CF]/58">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        <section id="results" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Case Studies"
              title="Measurable results across matching and allocation workflows"
              copy="These example outcomes show how algorithmic matching improves speed, quality, and network utilization."
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {caseStudies.map((study) => (
                <GlassCard key={study.title} className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-extrabold text-white">{study.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-[#EAE0CF]/62">{study.copy}</p>
                    </div>
                    <span className="rounded-2xl bg-[#EAE0CF] px-4 py-2 text-2xl font-extrabold text-[#111844]">
                      {study.metric}
                    </span>
                  </div>
                  <div className="mt-8 flex h-44 items-end gap-3 rounded-3xl border border-white/10 bg-[#050816]/55 p-4">
                    {study.bars.map((bar, index) => (
                      <motion.div
                        key={`${study.title}-${bar}`}
                        className="flex flex-1 items-end rounded-t-2xl bg-gradient-to-t from-[#4B5694] to-[#EAE0CF]"
                        initial={{ height: "12%" }}
                        whileInView={{ height: `${bar}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: index * 0.1 }}
                      />
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#111844]/45 px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Testimonials"
              title="Built for the people responsible for life-saving decisions"
              copy="Designed around transplant committees, coordinators, and verified donation networks."
            />
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <GlassCard key={testimonial.name} className="p-7">
                  <p className="text-lg leading-8 text-[#EAE0CF]/76">&quot;{testimonial.quote}&quot;</p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="grid size-12 place-items-center rounded-2xl bg-[#EAE0CF]/10 text-[#EAE0CF]">
                      <ShieldCheck className="size-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-extrabold text-white">{testimonial.name}</p>
                      <p className="text-sm text-[#EAE0CF]/58">{testimonial.role}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="How It Works"
              title="From registration to successful allocation"
              copy="A clear operational journey keeps medical teams aligned while the graph engine handles complex computation in the background."
            />
            <div className="mt-16 grid gap-5 lg:grid-cols-6">
              {timeline.map((item, index) => (
                <div key={item} className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#7288AE]/18 text-lg font-extrabold text-[#EAE0CF]">
                    {index + 1}
                  </span>
                  <h3 className="mt-7 text-base font-extrabold text-white">{item}</h3>
                  {index < timeline.length - 1 ? (
                    <span className="absolute -right-3 top-10 hidden size-6 place-items-center rounded-full border border-white/10 bg-[#050816] text-[#EAE0CF]/60 lg:grid">
                      <ChevronRight className="size-4" aria-hidden="true" />
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <IntakeForm />

        <section className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-[#EAE0CF]/70">Benefits</p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Higher confidence when every minute matters</h2>
              <p className="mt-5 text-base leading-8 text-[#EAE0CF]/68">
                The system improves the user journey for clinical teams and the allocation outcome for patients by combining compatibility logic with network optimization.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                  <CheckIcon className="size-6 shrink-0 text-emerald-200" aria-hidden="true" />
                  <h3 className="font-extrabold text-white">{benefit}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <SectionIntro
              eyebrow="FAQ"
              title="Common questions from hospitals and donation teams"
              copy="The platform is designed as a decision-support layer for verified clinical organizations."
            />
            <div className="mt-12 space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group rounded-3xl border border-white/10 bg-white/[0.045] p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold text-white">
                    {faq.question}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#7288AE]/18 text-[#EAE0CF] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm leading-7 text-[#EAE0CF]/66">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="px-5 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#EAE0CF]/16 bg-[linear-gradient(135deg,rgba(234,224,207,0.12),rgba(114,136,174,0.13)_38%,rgba(17,24,68,0.92))] p-8 shadow-2xl shadow-black/30 sm:p-12 lg:p-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_0.75fr] lg:items-center">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-[#EAE0CF]/72">Final CTA</p>
                <h2 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  Help Save More Lives With Intelligent Organ Matching
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[#EAE0CF]/72">
                  Deploy a trusted algorithmic matching layer that helps verified teams move from available organ to actionable allocation faster.
                </p>
                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="#registration"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE0CF] px-7 py-4 text-sm font-extrabold text-[#111844] transition hover:-translate-y-1 hover:bg-white"
                  >
                    Get Started
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="#results"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/8"
                  >
                    <BarChart3 className="size-4" aria-hidden="true" />
                    Review Outcomes
                  </Link>
                </div>
              </div>
              <div className="grid gap-3">
                {trustSignals.map((signal) => (
                  <div key={signal} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#050816]/45 p-4 text-sm font-bold text-[#EAE0CF]/76">
                    <CheckIcon className="size-5 shrink-0 text-emerald-200" aria-hidden="true" />
                    {signal}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-5 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-[#EAE0CF]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>OrganMatch AI. Advanced organ allocation intelligence for verified healthcare networks.</p>
          <p>Built with graph algorithms, clinical trust, and real-time coordination.</p>
        </div>
      </footer>

      <Link
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-white/12 bg-[#EAE0CF] text-[#111844] shadow-xl transition hover:-translate-y-1 hover:bg-white"
      >
        <ArrowUp className="size-5" aria-hidden="true" />
      </Link>
    </div>
  );
}
