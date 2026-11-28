// app/_component/SocialProofSection.tsx
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "./SectionHeader";

const STATS = [
  { value: "+۳۰۰,۰۰۰", label: "تیم فعال در سراسر جهان" },
  { value: "+۲۰۰", label: "کشور و منطقه جغرافیایی" },
  { value: "۸۵٪", label: "از شرکت‌های Fortune 500" },
];

export function SocialProofSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="مورد اعتماد تیم‌های کوچک و بزرگ"
          subtitle="تیم‌ها با جیرا کار تیمی را به نتایج ملموس تبدیل می‌کنند."
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 text-center">
          {STATS.map((stat) => (
            <Card key={stat.label} className="bg-slate-50/70">
              <CardContent className="p-6">
                <div className="text-3xl sm:text-4xl font-black text-blue-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-slate-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 shadow-xl">
          <blockquote className="text-lg sm:text-2xl font-medium leading-relaxed mb-6">
            «ایجنت‌های هوشمند در جیرا سطح توانایی تمام تیم‌ها را بالا برده‌اند؛ نیازی نیست حتماً متخصص هوش مصنوعی باشید تا از اتوماسیون‌ها استفاده کنید.»
          </blockquote>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800 pt-6">
            <div>
              <p className="font-bold">متیو هارگریوز</p>
              <p className="text-xs text-slate-400">مدیر تحویل محصول و اتوماسیون</p>
            </div>
            <a href="#updates" className="text-sm font-bold text-blue-400 hover:text-blue-300">
              مطالعه داستان موفقیت ←
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}