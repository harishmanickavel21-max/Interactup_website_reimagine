"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Users, Building2 } from "lucide-react";
import { INDIA_HUBS, IndiaHub } from "@/data/siteData";

export function IndiaNetworkMap() {
  const [selected, setSelected] = useState<IndiaHub>(INDIA_HUBS[0]);

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-center">
      {/* Interactive SVG Map */}
      <div className="lg:col-span-7 relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm">
        <svg
          viewBox="0 0 400 440"
          className="w-full max-h-[420px] mx-auto"
          role="img"
          aria-label="Interactive map of InteractUp chapters across India"
        >
          {/* Stylized India Silhouette */}
          <path
            d="M162,32 L195,45 L215,75 L252,102 L278,132 L338,138 L365,165 L340,192 L315,205 L292,232 L262,265 L235,305 L205,365 L182,412 L162,405 L140,355 L118,295 L98,245 L72,202 L58,162 L92,135 L118,108 L138,68 Z"
            className="fill-slate-100 stroke-slate-300 dark:fill-slate-800/80 dark:stroke-slate-700"
            strokeWidth="2"
          />

          {/* Network Connections from New Delhi */}
          {INDIA_HUBS.slice(1).map((hub) => (
            <line
              key={`line-${hub.id}`}
              x1={INDIA_HUBS[0].x}
              y1={INDIA_HUBS[0].y}
              x2={hub.x}
              y2={hub.y}
              className="stroke-brand-indigo/30 dark:stroke-indigo-400/30"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          ))}

          {/* City Nodes */}
          {INDIA_HUBS.map((hub) => {
            const isActive = selected.id === hub.id;
            return (
              <g
                key={hub.id}
                onClick={() => setSelected(hub)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(hub);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Select ${hub.city}, ${hub.state}`}
                className="cursor-pointer focus:outline-none"
              >
                {isActive && (
                  <motion.circle
                    cx={hub.x}
                    cy={hub.y}
                    r={18}
                    className="fill-brand-saffron/20"
                    initial={{ scale: 0.7, opacity: 0.8 }}
                    animate={{ scale: 1.35, opacity: 0.2 }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: "easeOut" }}
                  />
                )}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isActive ? 8 : 6}
                  className={
                    isActive
                      ? "fill-brand-saffron stroke-white dark:stroke-slate-900"
                      : "fill-brand-indigo stroke-white dark:stroke-slate-900 hover:fill-brand-saffron"
                  }
                  strokeWidth="2"
                />
                <text
                  x={hub.x + 11}
                  y={hub.y + 4}
                  className="text-[11px] font-medium fill-slate-700 dark:fill-slate-300 select-none"
                >
                  {hub.city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Hub Details */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-surface-dark-card p-6 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-saffron/10 px-3 py-1 text-xs font-semibold text-brand-saffron">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {selected.state}
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold">{selected.city} Hub</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{selected.highlight}</p>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-4 border border-slate-200/70 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Building2 className="h-4 w-4 text-brand-indigo" aria-hidden="true" />
                Campus Chapters
              </div>
              <p className="mt-1 font-display text-2xl font-bold">{selected.chapters}</p>
            </div>
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-4 border border-slate-200/70 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Users className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                Active Youth
              </div>
              <p className="mt-1 font-display text-2xl font-bold">{selected.members}</p>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Click any city node on the map to explore regional chapters. [PLACEHOLDER metrics]
          </p>
        </div>
      </div>
    </div>
  );
}
