"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-saffron to-brand-indigo text-white">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                Interact<span className="text-brand-saffron">Up</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              A registered national-level NGO empowering India&apos;s youth through
              opportunities, leadership, innovation, and collaboration.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Reg. NGO • Pan-India • www.interactup.in
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="/programs" className="hover:text-brand-saffron">Programs</Link></li>
              <li><Link href="/events" className="hover:text-brand-saffron">Events</Link></li>
              <li><Link href="/opportunities" className="hover:text-brand-saffron">Opportunities Board</Link></li>
              <li><Link href="/community" className="hover:text-brand-saffron">Community</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Collaborate
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="/colleges" className="hover:text-brand-saffron">For Colleges</Link></li>
              <li><Link href="/partners" className="hover:text-brand-saffron">Partners & Sponsors</Link></li>
              <li><Link href="/get-involved" className="hover:text-brand-saffron">Get Involved</Link></li>
              <li><Link href="/contact" className="hover:text-brand-saffron">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Youth Dispatch Newsletter
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Monthly opportunities, fellowships, and summit dates.
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex flex-col gap-2" noValidate>
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@college.edu.in"
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2 text-sm focus:border-brand-saffron focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-brand-saffron px-4 py-2 text-sm font-semibold text-white hover:bg-brand-saffron-dark transition-colors"
              >
                Subscribe
              </button>
              {status === "success" && (
                <p className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" /> Subscribed! (Placeholder endpoint)
                </p>
              )}
              {status === "error" && (
                <p className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400">
                  <AlertCircle className="h-4 w-4" /> Please enter a valid email address.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} InteractUp NGO. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built for India&apos;s Youth • Accessible & Open</p>
        </div>
      </div>
    </footer>
  );
}
