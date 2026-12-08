"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, ArrowRight, RotateCcw } from "lucide-react";

const QUESTIONS = [
  {
    id: "role",
    prompt: "Who are you?",
    options: [
      { label: "Student / Young Professional", value: "student" },
      { label: "Aspiring Entrepreneur", value: "founder" },
      { label: "College / Faculty Coordinator", value: "college" },
      { label: "Company / Brand Partner", value: "partner" },
    ],
  },
  {
    id: "goal",
    prompt: "What is your primary goal right now?",
    options: [
      { label: "Compete & win national recognition", value: "compete" },
      { label: "Build a startup or social venture", value: "build" },
      { label: "Lead a campus chapter or community", value: "lead" },
      { label: "Sponsor or collaborate with youth", value: "sponsor" },
    ],
  },
];

function getRecommendation(answers: Record<string, string>) {
  if (answers.role === "college") {
    return {
      title: "Launch an InteractUp Campus Chapter",
      desc: "Bring national competitions, leadership fellowships, and speaker sessions directly to your students.",
      href: "/colleges",
      cta: "Explore College Partnerships",
    };
  }
  if (answers.role === "partner" || answers.goal === "sponsor") {
    return {
      title: "Partner & Sponsor Youth Innovation",
      desc: "Co-brand national hackathons, sponsor fellowships, and connect with 45,000+ young builders.",
      href: "/partners",
      cta: "View Sponsorship Tiers",
    };
  }
  if (answers.role === "founder" || answers.goal === "build") {
    return {
      title: "Entrepreneurship Launchpad",
      desc: "Join our 12-week zero-equity cohort with founder mentorship and National Demo Day.",
      href: "/programs",
      cta: "View Launchpad Program",
    };
  }
  if (answers.goal === "lead") {
    return {
      title: "Youth Leadership Fellowship",
      desc: "Become a Campus Ambassador or City Lead and drive real-world impact in your region.",
      href: "/opportunities",
      cta: "Apply for Fellowship",
    };
  }
  return {
    title: "National Competitions & Summits",
    desc: "Dive into upcoming case challenges, CivicTech hackathons, and the 2027 Youth Summit.",
    href: "/events",
    cta: "Browse Upcoming Events",
  };
}

export function JourneyQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const current = QUESTIONS[step];
  const isDone = step >= QUESTIONS.length;
  const rec = getRecommendation(answers);

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-indigo dark:text-indigo-400">
          <Compass className="h-4 w-4" aria-hidden="true" />
          Interactive Path Finder
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setAnswers({});
            }}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
          </button>
        )}
      </div>

      {!isDone ? (
        <div className="mt-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold">{current.prompt}</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {current.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [current.id]: opt.value }));
                  setStep((s) => s + 1);
                }}
                className="flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-700 bg-surface-light dark:bg-surface-dark p-4 text-left text-sm font-medium hover:border-brand-saffron hover:bg-brand-saffron/5 transition-colors"
              >
                <span>{opt.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Recommended for you
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold">{rec.title}</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{rec.desc}</p>
          <Link
            href={rec.href}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-saffron px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-saffron-dark transition-colors"
          >
            {rec.cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
