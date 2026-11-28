// components/layout/Navbar.tsx
"use client";

import React, { useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/app/_component/landing.data";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="bg-slate-900 text-white text-xs py-2 px-4 text-center">
        آتلاسین به عنوان رهبر بازار در گزارش گارتنر ۲۰۲۶ معرفی شد.{" "}
        <a href="#updates" className="underline text-blue-300 hover:text-blue-200">
          مطالعه گزارش ←
        </a>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black flex items-center justify-center">
              J
            </span>
            <span className="text-xl font-extrabold text-slate-900">جیرا</span>
          </a>

          <ul className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
                >
                  {item.label}
                  {item.hasMenu && <ChevronDown className="w-4 h-4 text-slate-400" />}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <Button variant="ghost" size="icon" aria-label="جستجو">
            <Search className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            ورود
          </Button>
          <Button size="sm">دریافت رایگان</Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="باز کردن منو"
          className="lg:hidden"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <ul className="space-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-2 text-sm font-semibold text-slate-800"
                >
                  {item.label}
                  {item.hasMenu && <ChevronDown className="w-4 h-4 text-slate-400" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Button variant="outline" className="w-full">
              ورود
            </Button>
            <Button className="w-full">دریافت رایگان</Button>
          </div>
        </div>
      )}
    </header>
  );
}