import Image from "next/image";
import Link from "next/link";
import { Home, LayoutGrid } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="bg-background text-foreground flex min-h-screen flex-1 items-center justify-center py-12"
    >
      <Container className="flex flex-col items-center text-center">
        <div className="relative mb-8 w-full max-w-md">
          <Image
            src="/illustrations/404.svg"
            alt="تصویر صفحه یافت نشد"
            width={440}
            height={320}
            priority
            className="mx-auto h-auto w-full dark:hidden"
          />
          <Image
            src="/illustrations/404-dark.svg"
            alt="تصویر صفحه یافت نشد"
            width={440}
            height={320}
            priority
            className="mx-auto hidden h-auto w-full dark:block"
          />
        </div>

        <Badge variant="secondary" className="mb-3 px-3 py-1 text-xs font-bold">
          خطای ۴۰۴
        </Badge>

        <h1 className="text-foreground text-2xl font-extrabold sm:text-4xl">
          صفحه مورد نظر پیدا نشد
        </h1>

        <p className="text-muted-foreground mt-3 max-w-md text-sm leading-relaxed sm:text-base">
          متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد، حذف شده یا آدرس آن
          تغییر کرده است.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={cn(buttonVariants({ size: "lg" }), "gap-2 px-5")}
          >
            <Home aria-hidden="true" className="size-4" />
            بازگشت به صفحه اصلی
          </Link>

          <Link
            href="/boards"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "gap-2 px-5",
            )}
          >
            <LayoutGrid aria-hidden="true" className="size-4" />
            مشاهده بردها
          </Link>
        </div>
      </Container>
    </main>
  );
}
