// app/_component/TeamworkCtaSection.tsx
import React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SUITE_ITEMS = ["جیرا", "کانفلوئنس", "لوم", "Rovo"];

export function TeamworkCtaSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="rounded-3xl bg-blue-50/70 border border-blue-100 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-blue-600">مجموعه همکاری تیمی</span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              جیرا با مستندات و ویدیو قدرتمندتر است
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              جیرا را با کانفلوئنس برای مستندسازی، لوم برای پیام‌های ویدیویی و Rovo برای کشف دانش تیمی ترکیب کنید.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SUITE_ITEMS.map((item) => (
                <Badge key={item} variant="outline" className="bg-white px-3 py-1 text-xs">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <Button size="lg">امتحان رایگان همه ابزارها</Button>
            <Button variant="outline" size="lg">
              مشاهده تعرفه‌ها
            </Button>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950 text-white px-6 py-14 sm:p-16 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black">
            با ایجنت‌های هوشمند در جیرا سریع‌تر محصول منتشر کنید
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            همین امروز رایگان شروع کنید — بدون نیاز به کارت اعتباری.
          </p>
          <Button size="lg">دریافت رایگان جیرا</Button>
        </div>
      </div>
    </section>
  );
}