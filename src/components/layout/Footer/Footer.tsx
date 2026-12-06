import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="bg-white pt-10 pb-4 text-slate-600 md:pt-14">
      <Container>
        <div className="rounded-3xl border border-slate-200 bg-slate-100 px-6 pt-12 pb-8 sm:px-10">
          <div className="grid grid-cols-2 gap-8 border-b border-slate-200 pb-12 text-sm md:grid-cols-4">
            <div className="col-span-2 space-y-3 md:col-span-1">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 font-black text-white">
                  J
                </span>
                <span className="text-lg font-extrabold text-slate-900">
                  جیرا
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-500">
                پلتفرم برنامه‌ریزی، پیگیری و هماهنگی کار تیمی و ایجنت‌های
                هوشمند.
              </p>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900">محصولات</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    جیرا نرم‌افزار
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    مدیریت خدمات جیرا
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    کانفلوئنس
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    بیت‌باکت
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900">منابع</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    مستندات
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    قالب‌ها
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    انجمن کاربران
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    پشتیبانی
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="font-bold text-slate-900">شرکت</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#" className="hover:text-blue-600">
                    درباره ما
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    فرصت‌های شغلی
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    وبلاگ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-blue-600">
                    تماس با ما
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>توسعه یافته شده توسط  مرضیه منشی زاده کریمی</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-800">
                حریم خصوصی
              </a>
              <a href="#" className="hover:text-slate-800">
                شرایط استفاده
              </a>
              <a href="#" className="hover:text-slate-800">
                امنیت
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
