"use client";

import React, { useState } from "react";
import { Search, Calendar, MapPin, Award } from "lucide-react";
import { OPPORTUNITIES } from "@/data/siteData";

const TYPES = ["All", "Competition", "Internship", "Fellowship", "Program"] as const;

export default function OpportunitiesPage() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<(typeof TYPES)[number]>("All");

  const filtered = OPPORTUNITIES.filter((opp) => {
    const matchesType = typeFilter === "All" || opp.type === typeFilter;
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      opp.title.toLowerCase().includes(q) ||
      opp.description.toLowerCase().includes(q) ||
      opp.location.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron">
          Live Listings
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold">Opportunities Board</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Search competitions, internships, fellowships, and cohorts across India.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, city, or keyword..."
            aria-label="Search opportunities"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark-card pl-10 pr-4 py-2.5 text-sm focus:border-brand-saffron focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                typeFilter === t
                  ? "bg-brand-saffron text-white"
                  : "border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-sm text-slate-500">No opportunities match your search.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((opp) => (
            <div
              key={opp.id}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm"
            >
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {opp.type}
              </span>
              <h2 className="mt-3 font-display text-xl font-bold">{opp.title}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{opp.description}</p>

              <div className="mt-4 space-y-1.5 text-xs text-slate-500">
                <p className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-brand-saffron" aria-hidden="true" />
                  Deadline: {opp.deadline}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-indigo" aria-hidden="true" />
                  {opp.location}
                </p>
                <p className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  {opp.stipendOrPrize}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
