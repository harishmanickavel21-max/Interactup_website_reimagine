"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, Building2, Briefcase } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { IMPACT_STATS, PROGRAMS, PARTNERS } from "@/data/siteData";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { IndiaNetworkMap } from "@/components/IndiaNetworkMap";
import { JourneyQuiz } from "@/components/JourneyQuiz";
import { StoriesCarousel } from "@/components/StoriesCarousel";
import { MagneticButton } from "@/components/MagneticButton";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  const { t } = useApp();

  return (
    <div className="space-y-24 pb-24">
      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-gradient-to-tr from-brand-saffron/20 via-brand-indigo/15 to-emerald-500/15 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-surface-dark-card/80 px-4 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            {t.hero.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
          >
            {t.hero.titleStart}{" "}
            <span className="text-gradient block sm:inline">{t.hero.titleHighlight}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/opportunities"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-saffron px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-brand-saffron-dark transition-colors"
              >
                {t.hero.ctaPrimary} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#find-your-path"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark-card px-6 py-3.5 text-sm font-semibold hover:border-brand-indigo transition-colors"
              >
                {t.hero.ctaSecondary}
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* IMPACT STATS */}
      <ScrollReveal>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{t.sections.impactTitle}</h2>
          <p className="text-xs text-slate-500">{t.sections.impactNote}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm"
            >
              <p className="font-display text-4xl font-bold text-brand-saffron">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                {stat.label}
              </p>
              <p className="mt-1 text-[11px] text-slate-400">{stat.note}</p>
            </div>
          ))}
        </div>
        </section>
      </ScrollReveal>

      {/* INTERACTIVE INDIA NETWORK MAP */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{t.sections.mapTitle}</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{t.sections.mapSubtitle}</p>
        </div>
        <IndiaNetworkMap />
        </section>
      </ScrollReveal>

      {/* PROGRAMS */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{t.sections.programsTitle}</h2>
          <Link
            href="/programs"
            className="text-sm font-semibold text-brand-saffron hover:underline inline-flex items-center gap-1"
          >
            View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.id}
              className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 sm:p-8 shadow-sm hover:border-brand-saffron/60 transition-colors"
            >
              <span
                className={`inline-block rounded-full bg-gradient-to-r ${prog.accentColor} px-3 py-1 text-xs font-semibold text-white`}
              >
                {prog.category}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold">{prog.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{prog.description}</p>
              <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                {prog.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
              <Link
                href="/programs"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo dark:text-indigo-400 group-hover:translate-x-1 transition-transform"
              >
                Explore program <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
        </section>
      </ScrollReveal>

      {/* INTERACTIVE JOURNEY QUIZ */}
      <ScrollReveal delay={0.05}>
        <section id="find-your-path" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{t.sections.quizTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Answer 2 quick questions to get a tailored InteractUp recommendation.
          </p>
        </div>
        <JourneyQuiz />
        </section>
      </ScrollReveal>

      {/* AUDIENCE QUICK PATHS */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Award,
              title: "Students & Youth",
              desc: "Compete, intern, and join fellowships.",
              href: "/opportunities",
            },
            {
              icon: Building2,
              title: "Colleges",
              desc: "Launch a campus chapter or nominate a lead.",
              href: "/colleges",
            },
            {
              icon: Briefcase,
              title: "Companies & Brands",
              desc: "Sponsor summits & co-host hackathons.",
              href: "/partners",
            },
            {
              icon: Users,
              title: "Community",
              desc: "Connect with builders, mentors & founders.",
              href: "/community",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 hover:border-brand-saffron transition-colors"
            >
              <card.icon className="h-6 w-6 text-brand-saffron" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-bold">{card.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{card.desc}</p>
            </Link>
          ))}
        </div>
        </section>
      </ScrollReveal>

      {/* STORIES */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6">{t.sections.storiesTitle}</h2>
        <StoriesCarousel />
        </section>
      </ScrollReveal>

      {/* PARTNERS STRIP */}
      <ScrollReveal delay={0.05}>
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Ecosystem & Institutional Partners [PLACEHOLDER]
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNERS.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card px-4 py-5 text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {p.name.replace(" [PLACEHOLDER]", "")}
            </div>
          ))}
        </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
