"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { NEXT_FLAGSHIP_EVENT } from "@/data/siteData";
import { useApp } from "@/context/AppContext";

interface TimeLeft {
  days: number;
  hours: number;
  mins: number;
  secs: number;
}

function getTimeLeft(target: string): TimeLeft {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownBanner() {
  const { t } = useApp();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(NEXT_FLAGSHIP_EVENT.targetDate)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(NEXT_FLAGSHIP_EVENT.targetDate));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-brand-saffron/10 via-brand-indigo/10 to-emerald-500/10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-2.5 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
          <Calendar className="h-4 w-4 text-brand-saffron shrink-0" aria-hidden="true" />
          <span className="font-semibold text-brand-saffron">{t.countdown.label}:</span>
          <span className="truncate">{NEXT_FLAGSHIP_EVENT.title}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold">
            {[
              { v: timeLeft.days, l: t.countdown.days },
              { v: timeLeft.hours, l: t.countdown.hours },
              { v: timeLeft.mins, l: t.countdown.mins },
              { v: timeLeft.secs, l: t.countdown.secs },
            ].map((item) => (
              <span
                key={item.l}
                className="rounded-md bg-white/80 dark:bg-surface-dark-card px-2 py-1 shadow-sm border border-slate-200/70 dark:border-slate-700"
              >
                {String(item.v).padStart(2, "0")}
                <span className="ml-1 text-[10px] font-sans text-slate-500">{item.l}</span>
              </span>
            ))}
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-indigo dark:text-indigo-400 hover:underline"
          >
            Register <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
