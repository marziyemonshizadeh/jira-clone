import { Container } from "@/components/ui/container";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-background text-muted-foreground pt-10 pb-4 md:pt-14">
      <Container>
        <div className="border-border bg-surface-sunken rounded-3xl border px-6 pt-12 pb-8 sm:px-10">
          <div className="border-border grid grid-cols-2 gap-8 border-b pb-12 text-sm md:grid-cols-[1.6fr_1fr_1fr]">
            <div className="col-span-2 space-y-3 md:col-span-1">
              <div className="flex items-center gap-2">
                <span className="bg-brand text-primary-foreground flex h-7 w-7 items-center justify-center rounded-md font-black">
                  J
                </span>
                <span className="text-foreground text-lg font-extrabold">
                  جیرا
                </span>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                پلتفرم برنامه‌ریزی، پیگیری و هماهنگی کار تیمی و ایجنت‌های
                هوشمند.
              </p>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-foreground font-bold">محصولات</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#" className="hover:text-brand">
                    نرم افزار مدیریت پروزه
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand">
                    نرم افزار api document
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand">
                    نرم افزار رزرو میز کتابخانه
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand">
                    چت بات
                  </a>
                </li>
              </ul>
            </div>

            {/* <div className="space-y-2.5">
              <h4 className="text-foreground font-bold">منابع</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#" className="hover:text-brand">
                    مستندات
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-brand">
                    پشتیبانی
                  </a>
                </li>
              </ul>
            </div> */}

            <div className="space-y-2.5">
              <h4 className="text-foreground font-bold">شرکت</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/about-me" className="hover:text-brand">
                    درباره ما
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="hover:text-brand">
                    تماس با ما
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-brand">
                    مستندات
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-muted-foreground flex flex-col items-center justify-between gap-4 pt-6 text-xs sm:flex-row">
            <p>توسعه یافته شده توسط مرضیه منشی زاده کریمی</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground">
                حریم خصوصی
              </a>
              <a href="#" className="hover:text-foreground">
                شرایط استفاده
              </a>
              <a href="#" className="hover:text-foreground">
                امنیت
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}