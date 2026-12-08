"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Languages, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme, locale, toggleLocale, t } = useApp();

  const links = [
    { href: "/programs", label: t.nav.programs },
    { href: "/events", label: t.nav.events },
    { href: "/opportunities", label: t.nav.opportunities },
    { href: "/colleges", label: t.nav.colleges },
    { href: "/partners", label: t.nav.partners },
    { href: "/community", label: t.nav.community },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-surface-light/85 dark:bg-surface-dark/85 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-saffron to-brand-indigo text-white shadow-md">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            Interact<span className="text-brand-saffron">Up</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-brand-saffron"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language between English and Hindi"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            {locale === "en" ? "EN" : "हिं"}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/get-involved"
            className="hidden sm:inline-flex items-center rounded-xl bg-brand-saffron px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-saffron-dark transition-colors"
          >
            {t.nav.getInvolved}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="rounded-lg p-2 text-slate-700 dark:text-slate-200 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/get-involved"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-xl bg-brand-saffron px-4 py-2.5 text-sm font-semibold text-white"
            >
              {t.nav.getInvolved}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
