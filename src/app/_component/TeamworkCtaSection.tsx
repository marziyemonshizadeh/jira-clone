// app/_component/TeamworkCtaSection.tsx
import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

const SUITE_ITEMS = ["جیرا", "کانفلوئنس", "لوم", "Rovo"];

export function TeamworkCtaSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container className="space-y-14">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-blue-100 bg-blue-50/70 p-8 sm:p-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="text-xs font-bold text-blue-600">
              مجموعه همکاری تیمی
            </span>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
              جیرا با مستندات و ویدیو قدرتمندتر است
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              جیرا را با کانفلوئنس برای مستندسازی، لوم برای پیام‌های ویدیویی و
              Rovo برای کشف دانش تیمی ترکیب کنید.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SUITE_ITEMS.map((item) => (
                <Badge
                  key={item}
                  variant="outline"
                  className="bg-white px-3 py-1 text-xs"
                >
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
            <Button size="lg">امتحان رایگان همه ابزارها</Button>
            <Button variant="outline" size="lg">
              مشاهده تعرفه‌ها
            </Button>
          </div>
        </div>

        <div className="space-y-6 rounded-3xl bg-slate-950 px-6 py-14 text-center text-white sm:p-16">
          <h2 className="text-2xl font-black sm:text-4xl">
            با ایجنت‌های هوشمند در جیرا سریع‌تر محصول منتشر کنید
          </h2>
          <p className="mx-auto max-w-xl text-sm text-slate-300 sm:text-base">
            همین امروز رایگان شروع کنید — بدون نیاز به کارت اعتباری.
          </p>
          <Button size="lg">دریافت رایگان جیرا</Button>
        </div>
      </Container>
    </section>
  );
}
