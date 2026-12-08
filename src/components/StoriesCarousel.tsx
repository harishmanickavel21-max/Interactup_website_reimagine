"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { STORIES } from "@/data/siteData";

export function StoriesCarousel() {
  const [index, setIndex] = useState(0);
  const story = STORIES[index];

  const prev = () => setIndex((i) => (i - 1 + STORIES.length) % STORIES.length);
  const next = () => setIndex((i) => (i + 1) % STORIES.length);

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 sm:p-10 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <Quote className="h-8 w-8 text-brand-saffron shrink-0" aria-hidden="true" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous story"
            className="rounded-full border border-slate-200 dark:border-slate-700 p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next story"
            className="rounded-full border border-slate-200 dark:border-slate-700 p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <blockquote className="mt-6 font-display text-xl sm:text-2xl font-medium leading-relaxed">
        &ldquo;{story.quote}&rdquo;
      </blockquote>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 dark:border-slate-800 pt-4">
        <div>
          <p className="font-semibold">{story.name}</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {story.role} • {story.city}
          </p>
        </div>
        <span className="rounded-full bg-brand-indigo/10 px-3 py-1 text-xs font-semibold text-brand-indigo dark:text-indigo-400">
          {story.program} ({story.year})
        </span>
      </div>
    </div>
  );
}
