// app/_component/HeroSection.tsx
"use client";

import React, { useState } from "react";
import { Bot, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TRUSTED_LOGOS } from "./landing.data";

export function HeroSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
  };

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="secondary" className="px-3 py-1 text-xs font-bold">
              مدیریت پروژه برای عصر هوش مصنوعی
            </Badge>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-slate-900 leading-[1.2]">
              برنامه‌ها را به وظایف{" "}
              <span className="text-blue-600">آماده برای ایجنت</span> تبدیل کنید
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              سپس بسازید. کارها را میان اعضای تیم و ایجنت‌های هوش مصنوعی با زمینه کامل هماهنگ کنید.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-md space-y-2.5">
              <Label htmlFor="hero-email" className="text-xs font-semibold text-slate-700">
                ایمیل کاری
              </Label>
              <div className="flex flex-col sm:flex-row gap-2">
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
                <Button type="submit" className="h-11 px-6 shrink-0">
                  ادامه ←
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                با ایمیل کاری وارد شوید تا هم‌تیمی‌ها را بیابید و به Rovo دسترسی بگیرید.
              </p>
            </form>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-900 p-5 sm:p-8 shadow-xl">
              <Card className="border-0 shadow-lg">
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                      <Bot className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">ایجنت تریاژ جیرا</p>
                      <p className="text-xs text-slate-500">اولویت‌بندی خودکار تسک‌ها</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="gap-1 text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    در انتظار تایید
                  </Badge>
                </CardHeader>

                <CardContent className="pt-4 space-y-4">
                  <div className="rounded-lg bg-slate-50 p-3.5 space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>۳ تسک جدید آماده واگذاری به ایجنت است</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      تسک <span className="font-mono font-semibold" dir="ltr">CORE-118</span> برای اسپرینت جاری پیشنهاد شد.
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

        <div className="mt-16 pt-8 border-t border-slate-200 text-center space-y-6">
          <p className="text-xs sm:text-sm font-semibold text-slate-500">
            ۸۵٪ از شرکت‌های برتر Fortune 500 از محصولات آتلاسین استفاده می‌کنند
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-slate-400 font-bold text-lg sm:text-xl">
            {TRUSTED_LOGOS.map((brand) => (
              <span key={brand} dir="ltr">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}