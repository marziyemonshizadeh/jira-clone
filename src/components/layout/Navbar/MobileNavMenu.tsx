"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";

import { NAV_LINKS } from "@/app/_component/landing.data";
import { Button } from "@/components/ui/button";

interface MobileNavMenuProps {
  isAuthenticated: boolean;
}

export function MobileNavMenu({ isAuthenticated }: MobileNavMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "بستن منو" : "باز کردن منو"}
        aria-expanded={open}
        className="lg:hidden"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {open && (
        <div className="absolute inset-x-0 top-full space-y-3 border-t border-b border-slate-200 bg-white px-4 py-4 shadow-sm lg:hidden">
          <ul className="space-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-2 text-sm font-semibold text-slate-800"
                >
                  {item.label}
                  {item.hasMenu && (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </a>
              </li>
            ))}
          </ul>
          {!isAuthenticated && (
            <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
              <Button
                variant="outline"
                className="w-full"
                nativeButton={false}
                render={<Link href="/login" onClick={() => setOpen(false)} />}
              >
                ورود
              </Button>
              <Button
                className="w-full"
                nativeButton={false}
                render={<Link href="/signup" onClick={() => setOpen(false)} />}
              >
                دریافت رایگان
              </Button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
