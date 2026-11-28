// app/_component/AiEraSection.tsx
"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./SectionHeader";
import { AI_AGENTS, AI_TABS } from "./landing.data";

export function AiEraSection() {
  const [selectedId, setSelectedId] = useState(AI_TABS[0].id);
  const current = AI_TABS.find((tab) => tab.id === selectedId) ?? AI_TABS[0];

  return (
    <section className="bg-[#0B1221] text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          dark
          title="جیرا برای عصر هوش مصنوعی"
          subtitle="سازگار با ابزارهای کدنویسی و ایجنت‌های مبتنی بر پروتکل MCP"
        />

        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {AI_AGENTS.map((agent) => (
            <Badge
              key={agent}
              variant="secondary"
              dir="ltr"
              className="px-3.5 py-1.5 text-xs font-mono"
            >
              {agent}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3.5">
            {AI_TABS.map((tab) => {
              const active = tab.id === selectedId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedId(tab.id)}
                  className={`w-full text-start p-5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? "bg-slate-800/90 border-blue-500 shadow-lg"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">
                    {tab.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {tab.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900 border border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400">
                  <Terminal className="w-4 h-4" />
                  {current.badge}
                </span>
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              <div className="rounded-xl bg-slate-950 border border-slate-800 p-5 space-y-2.5">
                <p className="text-sm font-mono text-emerald-400" dir="ltr">
                  $ {current.command}
                </p>
                <p className="text-xs text-slate-400">{current.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}