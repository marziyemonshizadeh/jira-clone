// app/_component/AiEraSection.tsx
"use client";

import React, { useState } from "react";
import { Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./SectionHeader";
import { AI_AGENTS, AI_TABS } from "./landing.data";

export function AiEraSection() {
  const [selectedId, setSelectedId] = useState(AI_TABS[0].id);
  const current = AI_TABS.find((tab) => tab.id === selectedId) ?? AI_TABS[0];

  return (
    <section className="bg-[#0B1221] py-16 text-white md:py-24">
      <Container>
        <SectionHeader
          dark
          title="جیرا برای عصر هوش مصنوعی"
          subtitle="سازگار با ابزارهای کدنویسی و ایجنت‌های مبتنی بر پروتکل MCP"
        />

        <div className="mb-12 flex flex-wrap justify-center gap-2.5">
          {AI_AGENTS.map((agent) => (
            <Badge
              key={agent}
              variant="secondary"
              dir="ltr"
              className="px-3.5 py-1.5 font-mono text-xs"
            >
              {agent}
            </Badge>
          ))}
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            {AI_TABS.map((tab) => {
              const active = tab.id === selectedId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedId(tab.id)}
                  className={`w-full cursor-pointer rounded-2xl border p-5 text-start transition-all ${
                    active
                      ? "border-blue-500 bg-slate-800/90 shadow-lg"
                      : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                  }`}
                >
                  <h3 className="mb-1.5 text-base font-bold text-white sm:text-lg">
                    {tab.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {tab.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 rounded-2xl border border-slate-700/80 bg-slate-900 p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400">
                  <Terminal className="h-4 w-4" />
                  {current.badge}
                </span>
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              <div className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-950 p-5">
                <p className="font-mono text-sm text-emerald-400" dir="ltr">
                  $ {current.command}
                </p>
                <p className="text-xs text-slate-400">{current.status}</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
