// app/_component/HeroSection.tsx
"use client";

import React, { useState } from "react";
import { Bot, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { TRUSTED_LOGOS } from "./landing.data";

export function HeroSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
  };

  return (
    <section className="bg-linear-to-b from-slate-50 to-white pt-10 pb-16 md:pt-16 md:pb-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <Badge variant="secondary" className="px-3 py-1 text-xs font-bold">
              مدیریت پروژه برای عصر هوش مصنوعی
            </Badge>

            <h1 className="text-3xl leading-[1.2] font-black text-slate-900 sm:text-5xl lg:text-[52px]">
              برنامه‌ها را به وظایف{" "}
              <span className="text-blue-600">آماده برای ایجنت</span> تبدیل کنید
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              سپس بسازید. کارها را میان اعضای تیم و ایجنت‌های هوش مصنوعی با
              زمینه کامل هماهنگ کنید.
            </p>

            <form
              onSubmit={handleSubmit}
              className="w-full max-w-md space-y-2.5"
            >
              <Label
                htmlFor="hero-email"
                className="text-xs font-semibold text-slate-700"
              >
                ایمیل کاری
              </Label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  id="hero-email"
                  type="email"
                  dir="ltr"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 text-left"
                />
                <Button type="submit" className="h-11 shrink-0 px-6">
                  ادامه ←
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                با ایمیل کاری وارد شوید تا هم‌تیمی‌ها را بیابید و به Rovo دسترسی
                بگیرید.
              </p>
            </form>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-linear-to-br from-blue-600 via-indigo-600 to-slate-900 p-5 shadow-xl sm:p-8">
              <Card className="border-0 shadow-lg">
                <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Bot className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        ایجنت تریاژ جیرا
                      </p>
                      <p className="text-xs text-slate-500">
                        اولویت‌بندی خودکار تسک‌ها
                      </p>
                    </div>
                  </div>
                  <Badge variant="outline" className="gap-1 text-xs">
                    <Clock className="h-3.5 w-3.5" />
                    در انتظار تایید
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-4 pt-4">
                  <div className="space-y-2 rounded-lg bg-slate-50 p-3.5 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>۳ تسک جدید آماده واگذاری به ایجنت است</span>
                    </div>
                    <p className="leading-relaxed text-slate-600">
                      تسک{" "}
                      <span className="font-mono font-semibold" dir="ltr">
                        CORE-118
                      </span>{" "}
                      برای اسپرینت جاری پیشنهاد شد.
                    </p>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">
                      ویرایش
                    </Button>
                    <Button size="sm">تایید و ادامه ←</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className="mt-16 space-y-6 border-t border-slate-200 pt-8 text-center">
          <p className="text-xs font-semibold text-slate-500 sm:text-sm">
            ۸۵٪ از شرکت‌های برتر Fortune 500 از محصولات آتلاسین استفاده می‌کنند
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-lg font-bold text-slate-400 sm:gap-12 sm:text-xl">
            {TRUSTED_LOGOS.map((brand) => (
              <span key={brand} dir="ltr">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
