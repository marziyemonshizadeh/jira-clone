// app/_component/LatestUpdatesSection.tsx
import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "./SectionHeader";
import { LATEST_UPDATES } from "./landing.data";

export function LatestUpdatesSection() {
  return (
    <section id="updates" className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="تازه‌ترین نوآوری‌های جیرا را کشف کنید"
          subtitle="با آخرین امکانات و گزارش‌های تحلیلی به‌روز بمانید."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LATEST_UPDATES.map((item) => (
            <Card key={item.id} className="overflow-hidden flex flex-col justify-between">
              <div>
                <div className={`h-36 ${item.toneClass} p-5 flex items-end`}>
                  <Badge variant="secondary" className="text-xs font-bold">
                    {item.tag}
                  </Badge>
                </div>
                <CardContent className="pt-5">
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                </CardContent>
              </div>
              <CardFooter>
                <a href="#" className="text-xs font-bold text-blue-600 hover:text-blue-700">
                  {item.cta} ←
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}