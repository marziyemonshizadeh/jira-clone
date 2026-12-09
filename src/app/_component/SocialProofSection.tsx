// app/_component/SocialProofSection.tsx
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "./SectionHeader";

const STATS = [
  { value: "+۳۰۰,۰۰۰", label: "تیم فعال در سراسر جهان" },
  { value: "+۲۰۰", label: "کشور و منطقه جغرافیایی" },
  { value: "۸۵٪", label: "از شرکت‌های Fortune 500" },
];

export function SocialProofSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <SectionHeader
          title="مورد اعتماد تیم‌های کوچک و بزرگ"
          subtitle="تیم‌ها با جیرا کار تیمی را به نتایج ملموس تبدیل می‌کنند."
        />

        <div className="mb-12 grid grid-cols-1 gap-6 text-center sm:grid-cols-3">
          {STATS.map((stat) => (
            <Card key={stat.label} className="bg-slate-50/70">
              <CardContent className="p-6">
                <div className="mb-2 text-3xl font-black text-blue-600 sm:text-4xl">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-600">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-xl sm:p-12">
          <blockquote className="mb-6 text-lg leading-relaxed font-medium sm:text-2xl">
            «ایجنت‌های هوشمند در جیرا سطح توانایی تمام تیم‌ها را بالا برده‌اند؛
            نیازی نیست حتماً متخصص هوش مصنوعی باشید تا از اتوماسیون‌ها استفاده
            کنید.»
          </blockquote>
          <div className="flex flex-col justify-between gap-4 border-t border-slate-800 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-bold">متیو هارگریوز</p>
              <p className="text-xs text-slate-400">
                مدیر تحویل محصول و اتوماسیون
              </p>
            </div>
            <a
              href="#updates"
              className="text-sm font-bold text-blue-400 hover:text-blue-300"
            >
              مطالعه داستان موفقیت ←
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
