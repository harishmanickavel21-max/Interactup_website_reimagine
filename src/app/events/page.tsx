"use client";

import React, { useState } from "react";
import { Calendar, MapPin, CheckCircle2, X } from "lucide-react";
import { EVENTS, EventItem } from "@/data/siteData";

export default function EventsPage() {
  const [statusFilter, setStatusFilter] = useState<"All" | "Upcoming" | "Past">("All");
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regStatus, setRegStatus] = useState<"idle" | "success" | "error">("idle");

  const filtered = EVENTS.filter((e) =>
    statusFilter === "All" ? true : e.status === statusFilter
  );

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail)) {
      setRegStatus("error");
      return;
    }
    setRegStatus("success");
    setRegName("");
    setRegEmail("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron">
            Summits, Hackathons & Meetups
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold">Events</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(["All", "Upcoming", "Past"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                statusFilter === tab
                  ? "bg-brand-saffron text-white"
                  : "border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setViewMode(viewMode === "list" ? "calendar" : "list")}
            className="ml-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {viewMode === "list" ? "Calendar View" : "List View"}
          </button>
        </div>
      </div>

      {viewMode === "list" ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((evt) => (
            <div
              key={evt.id}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-indigo/10 px-3 py-1 text-xs font-semibold text-brand-indigo dark:text-indigo-400">
                    {evt.category} • {evt.mode}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      evt.status === "Upcoming" ? "text-emerald-600" : "text-slate-400"
                    }`}
                  >
                    {evt.status}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold">{evt.title}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{evt.summary}</p>
                <div className="mt-4 space-y-1.5 text-xs text-slate-500">
                  <p className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-brand-saffron" aria-hidden="true" />
                    {evt.displayDate}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-indigo" aria-hidden="true" />
                    {evt.location}
                  </p>
                </div>
              </div>

              {evt.status === "Upcoming" && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedEvent(evt);
                    setRegStatus("idle");
                  }}
                  className="mt-6 w-full rounded-xl bg-brand-saffron px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-saffron-dark transition-colors"
                >
                  Register Now {evt.spotsLeft ? `(${evt.spotsLeft} spots left)` : ""}
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6">
          <h2 className="font-display text-lg font-bold mb-4">Chronological Event Calendar</h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((evt) => (
              <div key={evt.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-mono text-brand-saffron">{evt.displayDate}</p>
                  <p className="font-semibold">{evt.title}</p>
                  <p className="text-xs text-slate-500">{evt.location}</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 w-fit">
                  {evt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-surface-dark-card p-6 shadow-xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-start justify-between">
              <div>
                <h3 id="modal-title" className="font-display text-xl font-bold">
                  Register for Event
                </h3>
                <p className="text-xs text-slate-500 mt-1">{selectedEvent.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close registration modal"
                className="rounded-lg p-1 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {regStatus === "success" ? (
              <div className="mt-6 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
                <p className="font-semibold">Registration Received!</p>
                <p className="text-xs text-slate-500">
                  Placeholder confirmation — connect your backend endpoint in production.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRegister} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="reg-name" className="block text-xs font-semibold mb-1">
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2 text-sm"
                    placeholder="Aarav Sharma"
                  />
                </div>
                <div>
                  <label htmlFor="reg-email" className="block text-xs font-semibold mb-1">
                    Email Address
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2 text-sm"
                    placeholder="aarav@college.edu.in"
                  />
                </div>
                {regStatus === "error" && (
                  <p className="text-xs text-rose-600">Please enter a valid name and email.</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-brand-saffron px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-saffron-dark"
                >
                  Confirm Registration
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
