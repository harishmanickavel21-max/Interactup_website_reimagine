"use client";

import React, { useState } from "react";
import { Users, MapPin } from "lucide-react";
import { COMMUNITY_MEMBERS } from "@/data/siteData";

const TRACKS = ["All", "Builder", "Leader", "Founder", "Mentor"] as const;

export default function CommunityPage() {
  const [track, setTrack] = useState<(typeof TRACKS)[number]>("All");

  const filtered = COMMUNITY_MEMBERS.filter((m) =>
    track === "All" ? true : m.track === track
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-saffron">
            <Users className="h-4 w-4" aria-hidden="true" />
            Peer Network [PLACEHOLDER PROFILES]
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold">Community Directory</h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {TRACKS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTrack(t)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                track === t
                  ? "bg-brand-saffron text-white"
                  : "border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((m) => (
          <div
            key={m.id}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm"
          >
            <span className="rounded-full bg-brand-indigo/10 px-2.5 py-1 text-[11px] font-semibold text-brand-indigo dark:text-indigo-400">
              {m.track}
            </span>
            <h2 className="mt-3 font-display text-lg font-bold">{m.name}</h2>
            <p className="text-xs font-medium text-slate-600 dark:text-slate-400">{m.role}</p>
            <p className="mt-1 text-xs text-slate-500">{m.collegeOrOrg}</p>
            <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-brand-saffron" aria-hidden="true" />
              {m.city}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {m.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
