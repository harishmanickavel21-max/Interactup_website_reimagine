import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Users } from "lucide-react";
import { PROGRAMS } from "@/data/siteData";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Programs & Initiatives",
  description:
    "Explore InteractUp's national competitions, entrepreneurship launchpad, youth leadership fellowship, and international youth summits.",
};

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron">
          Our Core Pillars
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
          Programs & Initiatives
        </h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Every InteractUp program is designed to move young people from curiosity to
          real-world execution, leadership, and national collaboration.
        </p>
      </div>

      <ScrollReveal>
        <div className="grid gap-8 md:grid-cols-2">
        {PROGRAMS.map((prog) => (
          <article
            key={prog.id}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <span
                className={`inline-block rounded-full bg-gradient-to-r ${prog.accentColor} px-3 py-1 text-xs font-semibold text-white`}
              >
                {prog.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold">{prog.title}</h2>
              <p className="mt-1 text-sm font-medium text-brand-indigo dark:text-indigo-400">
                {prog.tagline}
              </p>
              <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {prog.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-brand-saffron" aria-hidden="true" />
                  {prog.audience}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  {prog.duration}
                </span>
              </div>

              <ul className="mt-6 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-4 text-sm">
                {prog.highlights.map((item) => (
                  <li key={item} className="text-slate-700 dark:text-slate-300">
                    ✓ {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href="/opportunities"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-saffron px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-saffron-dark transition-colors"
              >
                Apply / Explore <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
