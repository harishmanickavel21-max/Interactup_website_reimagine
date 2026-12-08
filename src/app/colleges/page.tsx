"use client";

import React, { useState } from "react";
import { Building2, CheckCircle2, AlertCircle } from "lucide-react";

export default function CollegesPage() {
  const [college, setCollege] = useState("");
  const [coordinator, setCoordinator] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("Campus Chapter");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!college.trim() || !coordinator.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setCollege("");
    setCoordinator("");
    setEmail("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-indigo/10 px-3 py-1 text-xs font-semibold text-brand-indigo dark:text-indigo-400">
          <Building2 className="h-4 w-4" aria-hidden="true" />
          For Colleges & Universities
        </span>
        <h1 className="font-display text-4xl font-bold">
          Bring InteractUp to Your Campus
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Partner with InteractUp to unlock national competitions, entrepreneurship
          bootcamps, verified leadership fellowships, and placement-ready skill tracks
          for your students.
        </p>
        <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <li>✓ Zero-cost institutional MoU & chapter onboarding</li>
          <li>✓ Dedicated national coordinator support & event toolkits</li>
          <li>✓ Participation tracking & annual impact report for your institution</li>
        </ul>
      </div>

      <div className="lg:col-span-6">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 sm:p-8 shadow-sm space-y-4"
        >
          <h2 className="font-display text-xl font-bold">
            Request Partnership / Nominate a Coordinator
          </h2>

          <div>
            <label htmlFor="col-name" className="block text-xs font-semibold mb-1">
              College / University Name
            </label>
            <input
              id="col-name"
              type="text"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              placeholder="e.g., NIT Trichy"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="col-coord" className="block text-xs font-semibold mb-1">
              Faculty or Student Coordinator Name
            </label>
            <input
              id="col-coord"
              type="text"
              value={coordinator}
              onChange={(e) => setCoordinator(e.target.value)}
              placeholder="Dr. Meenakshi Iyer / Rohan Verma"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="col-email" className="block text-xs font-semibold mb-1">
              Official Email
            </label>
            <input
              id="col-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="coordinator@college.ac.in"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            />
          </div>

          <div>
            <label htmlFor="col-type" className="block text-xs font-semibold mb-1">
              Collaboration Type
            </label>
            <select
              id="col-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            >
              <option>Campus Chapter</option>
              <option>Nominate Student Coordinator</option>
              <option>Host Regional Summit / Hackathon</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-brand-saffron px-5 py-3 text-sm font-semibold text-white hover:bg-brand-saffron-dark transition-colors"
          >
            Submit Campus Request
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" /> Request submitted! (Placeholder endpoint)
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400">
              <AlertCircle className="h-4 w-4" /> Please fill all fields with a valid email.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
