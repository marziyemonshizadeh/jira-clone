// app/_component/LatestUpdatesSection.tsx
import React from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./SectionHeader";
import { LATEST_UPDATES } from "./landing.data";

export function LatestUpdatesSection() {
  return (
    <section id="updates" className="bg-slate-50 py-16 md:py-24">
      <Container>
        <SectionHeader
          title="تازه‌ترین نوآوری‌های جیرا را کشف کنید"
          subtitle="با آخرین امکانات و گزارش‌های تحلیلی به‌روز بمانید."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LATEST_UPDATES.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className={`h-36 ${item.toneClass} flex items-end p-5`}>
                  <Badge variant="secondary" className="text-xs font-bold">
                    {item.tag}
                  </Badge>
                </div>
                <CardContent className="pt-5">
                  <h3 className="text-base leading-snug font-bold text-slate-900">
                    {item.title}
                  </h3>
                </CardContent>
              </div>
              <CardFooter>
                <a
                  href="#"
                  className="text-brand hover:text-brand-hover text-xs font-bold"
                >
                  {item.cta} ←
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
