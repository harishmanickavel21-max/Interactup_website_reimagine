import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Join InteractUp as a student, college, corporate partner, or volunteer.",
};

const PATHS = [
  {
    title: "For Students & Youth",
    desc: "Compete in national challenges, apply for fellowships, and attend youth summits.",
    href: "/opportunities",
    cta: "Browse Opportunities",
  },
  {
    title: "For Colleges & Institutions",
    desc: "Start an InteractUp Campus Chapter and nominate your student coordinator.",
    href: "/colleges",
    cta: "Partner With Us",
  },
  {
    title: "For Companies & Brands",
    desc: "Sponsor national hackathons, mentor founders, and connect with youth talent.",
    href: "/partners",
    cta: "Explore Sponsorships",
  },
  {
    title: "For Volunteers & Mentors",
    desc: "Contribute your expertise as a jury member, speaker, or regional mentor.",
    href: "/contact",
    cta: "Reach Out",
  },
];

export default function GetInvolvedPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron">
          Join the Movement
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold">Get Involved</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Choose your path to collaborate with InteractUp across India.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {PATHS.map((p) => (
          <div
            key={p.title}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-8 shadow-sm flex flex-col justify-between"
          >
            <div>
              <h2 className="font-display text-2xl font-bold">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.desc}</p>
            </div>
            <Link
              href={p.href}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-saffron hover:underline"
            >
              {p.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
