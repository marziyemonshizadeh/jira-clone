// app/_component/KanbanShowcaseSection.tsx
import React from "react";
import { CheckSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./SectionHeader";
import { KANBAN_CARDS, KANBAN_COLUMNS } from "./landing.data";

export function KanbanShowcaseSection() {
  return (
    <section id="features" className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeader
          title="هر تیمی در جیرا بهتر کار می‌کند"
          subtitle="طراحی، بازاریابی، منابع انسانی، عملیات و مهندسی را در یک فضای مشترک گرد هم آورید."
        />

        <div className="mb-10 flex justify-center">
          <Button size="lg">شروع رایگان ←</Button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-md sm:p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-xs font-bold text-white">
                S
              </span>
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                پروژه کمپین تابستانه
              </h3>
            </div>

            <div className="flex gap-2 text-xs font-medium text-slate-600">
              <Badge variant="secondary">بورد</Badge>
              <span className="rounded-md px-2.5 py-0.5">لیست</span>
              <span className="rounded-md px-2.5 py-0.5">خط زمانی</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KANBAN_COLUMNS.map((col) => {
              const items = KANBAN_CARDS.filter(
                (card) => card.column === col.key,
              );
              return (
                <div
                  key={col.key}
                  className="min-h-[210px] space-y-3 rounded-xl bg-slate-100/90 p-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-slate-700">
                      {col.label}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {items.length}
                    </Badge>
                  </div>

                  <div className="space-y-2.5">
                    {items.map((item) => (
                      <Card key={item.id} className="shadow-2xs">
                        <CardContent className="space-y-2.5 p-3.5">
                          <p className="text-xs leading-snug font-medium text-slate-800 sm:text-sm">
                            {item.title}
                          </p>

                          {item.agent && (
                            <Badge
                              variant="secondary"
                              className="gap-1 text-[11px]"
                            >
                              <Sparkles className="h-3 w-3" />
                              {item.agent}
                            </Badge>
                          )}

                          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                            <span
                              className="inline-flex items-center gap-1 font-mono"
                              dir="ltr"
                            >
                              <CheckSquare className="h-3.5 w-3.5 text-blue-600" />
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
      </Container>
    </section>
  );
}
