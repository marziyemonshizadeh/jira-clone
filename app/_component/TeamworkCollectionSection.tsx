// src/components/organisms/TeamworkCollectionSection.tsx & Footer
import { Button } from "@/components/ui/button";
import React from "react";

export const TeamworkCollectionSection: React.FC = () => {
  const products = ["جیرا (Jira)", "کانفلوئنس (Confluence)", "لوم (Loom)", "روو (Rovo)"];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Teamwork Collection Box */}
        <div className="rounded-3xl bg-blue-50/70 border border-blue-100 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-blue-600 uppercase">
              مجموعه همکاری تیمی
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              جیرا با مستندات و ویدیو قدرتمندتر است
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              جیرا را با کانفلوئنس برای مستندسازی، لوم برای پیام‌های ویدیویی غیرهمزمان و Rovo برای کشف دانش سازمانی ترکیب کنید.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {products.map((prod) => (
                <span
                  key={prod}
                  className="px-3 py-1.5 rounded-lg bg-white border border-blue-200 text-xs font-bold text-slate-800"
                >
                  {prod}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
            <Button variant="primary" size="lg">
              امتحان رایگان همه ابزارها
            </Button>
            <Button variant="outline" size="lg">
              مشاهده تعرفه‌ها
            </Button>
          </div>
        </div>

        {/* Bottom Dark CTA Banner */}
        <div className="rounded-3xl bg-slate-950 text-white px-6 py-14 sm:p-16 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black">
            با ایجنت‌های هوشمند در جیرا سریع‌تر محصول منتشر کنید
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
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