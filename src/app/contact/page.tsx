"use client";

import React, { useState } from "react";
import { Mail, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message.trim()) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-5 space-y-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-saffron">
          Contact InteractUp
        </p>
        <h1 className="font-display text-4xl font-bold">Let&apos;s Talk</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Questions about national competitions, campus chapters, or partnerships? Send us a
          note and our team will respond within 48 hours.
        </p>
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <p className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-brand-saffron" aria-hidden="true" />
            contact@interactup.in [PLACEHOLDER]
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-brand-indigo" aria-hidden="true" />
            New Delhi, India (Pan-India Operations)
          </p>
        </div>
      </div>

      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 sm:p-8 shadow-sm space-y-4"
        >
          <div>
            <label htmlFor="c-name" className="block text-xs font-semibold mb-1">
              Your Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-xs font-semibold mb-1">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label htmlFor="c-msg" className="block text-xs font-semibold mb-1">
              Message
            </label>
            <textarea
              id="c-msg"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-surface-light dark:bg-surface-dark px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-brand-saffron px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-saffron-dark"
          >
            Send Message
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-xs text-emerald-600">
              <CheckCircle2 className="h-4 w-4" /> Message sent! (Placeholder endpoint)
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-xs text-rose-600">
              <AlertCircle className="h-4 w-4" /> Please complete all fields with a valid email.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
