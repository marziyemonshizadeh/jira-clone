// app/_component/SectionHeader.tsx
import React from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export function SectionHeader({ title, subtitle, dark = false }: SectionHeaderProps) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-snug ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}