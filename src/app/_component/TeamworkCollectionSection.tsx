// src/components/organisms/TeamworkCollectionSection.tsx & Footer
import { Button } from "@/components/ui/button";
import React from "react";

export const TeamworkCollectionSection: React.FC = () => {
  const products = [
    "جیرا (Jira)",
    "کانفلوئنس (Confluence)",
    "لوم (Loom)",
    "روو (Rovo)",
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        {/* Teamwork Collection Box */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-blue-100 bg-blue-50/70 p-8 sm:p-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="text-brand text-xs font-bold uppercase">
              مجموعه همکاری تیمی
            </span>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
              جیرا با مستندات و ویدیو قدرتمندتر است
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              جیرا را با کانفلوئنس برای مستندسازی، لوم برای پیام‌های ویدیویی
              غیرهمزمان و Rovo برای کشف دانش سازمانی ترکیب کنید.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {products.map((prod) => (
                <span
                  key={prod}
                  className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800"
                >
                  {prod}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
            <Button variant="primary" size="lg">
              امتحان رایگان همه ابزارها
            </Button>
            <Button variant="outline" size="lg">
              مشاهده تعرفه‌ها
            </Button>
          </div>
        </div>

        {/* Bottom Dark CTA Banner */}
        <div className="space-y-6 rounded-3xl bg-slate-950 px-6 py-14 text-center text-white sm:p-16">
          <h2 className="text-2xl font-black sm:text-4xl">
            با ایجنت‌های هوشمند در جیرا سریع‌تر محصول منتشر کنید
          </h2>
          <p className="mx-auto max-w-xl text-sm text-slate-300 sm:text-base">
            همین امروز رایگان شروع کنید — بدون نیاز به کارت اعتباری.
          </p>
          <Button variant="primary" size="lg">
            دریافت رایگان جیرا
          </Button>
        </div>
      </div>
    </section>
  );
};
