// components/layout/Footer.tsx
import React from "react";

export function Footer() {
  return (
    <footer className="bg-slate-100 border-t border-slate-200 pt-14 pb-10 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200 text-sm">
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-md bg-blue-600 text-white font-black flex items-center justify-center">
                J
              </span>
              <span className="font-extrabold text-slate-900 text-lg">جیرا</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              پلتفرم برنامه‌ریزی، پیگیری و هماهنگی کار تیمی و ایجنت‌های هوشمند.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-slate-900">محصولات</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-blue-600">جیرا نرم‌افزار</a></li>
              <li><a href="#" className="hover:text-blue-600">مدیریت خدمات جیرا</a></li>
              <li><a href="#" className="hover:text-blue-600">کانفلوئنس</a></li>
              <li><a href="#" className="hover:text-blue-600">بیت‌باکت</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-slate-900">منابع</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-blue-600">مستندات</a></li>
              <li><a href="#" className="hover:text-blue-600">قالب‌ها</a></li>
              <li><a href="#" className="hover:text-blue-600">انجمن کاربران</a></li>
              <li><a href="#" className="hover:text-blue-600">پشتیبانی</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-slate-900">شرکت</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-blue-600">درباره ما</a></li>
              <li><a href="#" className="hover:text-blue-600">فرصت‌های شغلی</a></li>
              <li><a href="#" className="hover:text-blue-600">وبلاگ</a></li>
              <li><a href="#" className="hover:text-blue-600">تماس با ما</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© ۲۰۲۶ تمامی حقوق محفوظ است.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-800">حریم خصوصی</a>
            <a href="#" className="hover:text-slate-800">شرایط استفاده</a>
            <a href="#" className="hover:text-slate-800">امنیت</a>
          </div>
        </div>
      </div>
    </footer>
  );
}