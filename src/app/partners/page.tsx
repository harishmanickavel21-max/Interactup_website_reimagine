"use client";

import React, { useState } from "react";
import { Briefcase, CheckCircle2, AlertCircle } from "lucide-react";
import { PARTNERS } from "@/data/siteData";

const TIERS = [
  {
    name: "Title Partner",
    price: "Custom CSR / Annual [PLACEHOLDER]",
    perks: ["Co-brand National Youth Summit", "Keynote & Jury Seats", "Pan-India Campus Reach"],
  },
  {
    name: "Strategic Partner",
    price: "Program-Level [PLACEHOLDER]",
    perks: ["Sponsor a National Competition", "Talent & Fellowship Pipeline", "Brand Showcase"],
  },
  {
    name: "Ecosystem Partner",
    price: "In-Kind / Mentorship [PLACEHOLDER]",
    perks: ["Provide Mentors or Credits", "Community Workshop Hosting", "Logo & Impact Mention"],
  },
];

export default function PartnersPage() {
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!org.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setOrg("");
    setEmail("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-saffron/10 px-3 py-1 text-xs font-semibold text-brand-saffron">
          <Briefcase className="h-4 w-4" aria-hidden="true" />
          Partners & Sponsors
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold">
          Co-Invest in India&apos;s Next Generation
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          Align your brand, CSR mandate, or talent strategy with 45,000+ ambitious
          students and young builders across 22+ states.
        </p>
      </div>

      {/* Tiers */}
      <div className="grid gap-6 md:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm"
          >
            <h2 className="font-display text-xl font-bold">{tier.name}</h2>
            <p className="mt-1 text-xs font-semibold text-brand-indigo dark:text-indigo-400">
              {tier.price}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {tier.perks.map((p) => (
                <li key={p}>• {p}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Current Partners */}
      <div>
        <h2 className="font-display text-2xl font-bold mb-4">
          Current Partners [PLACEHOLDER]
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PARTNERS.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-4 text-center"
            >
              <p className="text-xs font-semibold">{p.name.replace(" [PLACEHOLDER]", "")}</p>
              <p className="mt-1 text-[11px] text-slate-500">{p.tier}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiry Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 sm:p-8 shadow-sm space-y-4"
      >
        <h2 className="font-display text-xl font-bold">Partnership Inquiry</h2>
        <div>
          <label htmlFor="p-org" className="block text-xs font-semibold mb-1">
            Organization / Brand Name
          </label>
          <input
            id="p-org"
            type="text"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="Acme India Pvt. Ltd."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
          />
        </div>
        <div>
          <label htmlFor="p-email" className="block text-xs font-semibold mb-1">
            Work Email
          </label>
          <input
            id="p-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="partnerships@company.com"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-brand-saffron px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-saffron-dark"
        >
          Request Partnership Deck
        </button>
        {status === "success" && (
          <p className="flex items-center gap-2 text-xs text-emerald-600">
            <CheckCircle2 className="h-4 w-4" /> Inquiry received! (Placeholder endpoint)
          </p>
        )}
        {status === "error" && (
          <p className="flex items-center gap-2 text-xs text-rose-600">
            <AlertCircle className="h-4 w-4" /> Please enter organization name and valid email.
          </p>
        )}
      </form>
    </div>
  );
}
