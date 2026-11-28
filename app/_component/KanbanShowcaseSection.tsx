// app/_component/KanbanShowcaseSection.tsx
import React from "react";
import { CheckSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./SectionHeader";
import { KANBAN_CARDS, KANBAN_COLUMNS } from "./landing.data";

export function KanbanShowcaseSection() {
  return (
    <section id="features" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="هر تیمی در جیرا بهتر کار می‌کند"
          subtitle="طراحی، بازاریابی، منابع انسانی، عملیات و مهندسی را در یک فضای مشترک گرد هم آورید."
        />

        <div className="flex justify-center mb-10">
          <Button size="lg">شروع رایگان ←</Button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-6 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-md bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
                S
              </span>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                پروژه کمپین تابستانه
              </h3>
            </div>

            <div className="flex gap-2 text-xs font-medium text-slate-600">
              <Badge variant="secondary">بورد</Badge>
              <span className="px-2.5 py-0.5 rounded-md">لیست</span>
              <span className="px-2.5 py-0.5 rounded-md">خط زمانی</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KANBAN_COLUMNS.map((col) => {
              const items = KANBAN_CARDS.filter((card) => card.column === col.key);
              return (
                <div
                  key={col.key}
                  className="rounded-xl bg-slate-100/90 p-3 space-y-3 min-h-[210px]"
                >
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-slate-700">{col.label}</span>
                    <Badge variant="outline" className="text-xs">
                      {items.length}
                    </Badge>
                  </div>

                  <div className="space-y-2.5">
                    {items.map((item) => (
                      <Card key={item.id} className="shadow-2xs">
                        <CardContent className="p-3.5 space-y-2.5">
                          <p className="text-xs sm:text-sm font-medium text-slate-800 leading-snug">
                            {item.title}
                          </p>

                          {item.agent && (
                            <Badge variant="secondary" className="gap-1 text-[11px]">
                              <Sparkles className="w-3 h-3" />
                              {item.agent}
                            </Badge>
                          )}

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                            <span className="inline-flex items-center gap-1 font-mono" dir="ltr">
                              <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
                              {item.key}
                            </span>
                            <span>{item.owner}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}