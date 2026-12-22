"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Palette, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export const COLOR_THEMES = [
  { id: "blue", label: "آبی کلاسیک", name: "Blue" },
  { id: "orange", label: "نارنجی", name: "Postman" },
  { id: "green", label: "سبز", name: "WhatsApp" },
  { id: "violet", label: "بنفش", name: "Miro" },
] as const;

export type ColorThemeId = (typeof COLOR_THEMES)[number]["id"];
export type ThemeMode = "light" | "dark" | "system";

const COLOR_THEME_STORAGE_KEY = "color-theme";
const COLOR_THEME_EVENT = "color-theme-change";

function isValidColorTheme(value: string | null): value is ColorThemeId {
  return COLOR_THEMES.some((item) => item.id === value);
}

function getStoredColorTheme(): ColorThemeId {
  if (typeof window === "undefined") {
    return "blue";
  }
  const attr = document.documentElement.getAttribute("data-theme");
  if (isValidColorTheme(attr)) {
    return attr;
  }
  const stored = window.localStorage.getItem(COLOR_THEME_STORAGE_KEY);
  return isValidColorTheme(stored) ? stored : "blue";
}

function subscribeColorTheme(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === COLOR_THEME_STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(COLOR_THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(COLOR_THEME_EVENT, callback);
  };
}

export function useColorTheme() {
  const colorTheme = useSyncExternalStore<ColorThemeId>(
    subscribeColorTheme,
    getStoredColorTheme,
    () => "blue",
  );

  const setColorTheme = useCallback((nextTheme: ColorThemeId) => {
    if (typeof window === "undefined") {
      return;
    }
    window.localStorage.setItem(COLOR_THEME_STORAGE_KEY, nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.dispatchEvent(new Event(COLOR_THEME_EVENT));
  }, []);

  const currentTheme =
    COLOR_THEMES.find((item) => item.id === colorTheme) ?? COLOR_THEMES[0];

  return { colorTheme, currentTheme, setColorTheme };
}

const THEME_MODES: Array<{
  id: ThemeMode;
  label: string;
  Icon: typeof Sun;
}> = [
  { id: "light", label: "روشن", Icon: Sun },
  { id: "dark", label: "تاریک", Icon: Moon },
  { id: "system", label: "سیستم", Icon: Monitor },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme: mode, setTheme: setMode } = useTheme();
  const { colorTheme, currentTheme, setColorTheme } = useColorTheme();

  const activeMode: ThemeMode =
    mode === "dark" || mode === "system" ? mode : "light";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`تنظیمات ظاهر و رنگ‌بندی محیط (تم فعلی: ${currentTheme.label})`}
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className={cn("gap-2", className)}
          />
        }
      >
        <Palette className="text-primary size-4" aria-hidden="true" />
        <span
          data-theme={colorTheme}
          className="border-border size-3 shrink-0 rounded-full border bg-[var(--theme-swatch)]"
          aria-hidden="true"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-60" align="end" dir="rtl">
        <DropdownMenuGroup>
          <DropdownMenuLabel>حالت نمایش</DropdownMenuLabel>
          <div className="grid grid-cols-3 gap-1 p-1.5">
            {THEME_MODES.map(({ id, label, Icon }) => {
              const isSelected = activeMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 rounded-md border px-2 py-1.5 text-xs font-medium transition-colors",
                    isSelected
                      ? "border-primary bg-brand-subtle text-primary"
                      : "border-border bg-background text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                  )}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuLabel>انتخاب رنگ‌بندی</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            aria-label="رنگ‌بندی محیط"
            value={colorTheme}
            onValueChange={(value) => {
              const selected = COLOR_THEMES.find((item) => item.id === value);
              if (selected) {
                setColorTheme(selected.id);
              }
            }}
          >
            {COLOR_THEMES.map((item) => (
              <DropdownMenuRadioItem key={item.id} value={item.id}>
                <span
                  data-theme={item.id}
                  className="border-border size-4 shrink-0 rounded-full border bg-[var(--theme-swatch)]"
                  aria-hidden="true"
                />
                <span className="flex flex-1 items-center justify-between gap-3">
                  <span>{item.label}</span>
                  <span dir="ltr" className="text-muted-foreground text-xs">
                    {item.name}
                  </span>
                </span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
