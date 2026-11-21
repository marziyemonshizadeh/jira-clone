"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { validateEmail, validatePassword } from "@/lib/validation";

type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

function getSafeContinueUrl(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }

  return value;
}

export default function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const continueUrl = getSafeContinueUrl(searchParams.get("continue"));
  const linkQuery =
    continueUrl === "/" ? "" : `?continue=${encodeURIComponent(continueUrl)}`;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [generalError, setGeneralError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGeneralError(undefined);

    const nextErrors: FormErrors = {
      name: name.trim() ? undefined : "لطفاً نام و نام خانوادگی خود را وارد کنید.",
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword:
        confirmPassword === password ? undefined : "رمزهای عبور یکسان نیستند.",
    };

    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });

      if (!response.ok) {
        const result: unknown = await response.json();
        const message =
          result &&
          typeof result === "object" &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : "ایجاد حساب انجام نشد. لطفاً دوباره تلاش کنید.";
        setGeneralError(message);
        return;
      }

      router.push(continueUrl);
      router.refresh();
    } catch {
      setGeneralError("ایجاد حساب انجام نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsLoading(false);
    }
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded border bg-white px-3 py-2.5 text-sm text-[#172B4D] outline-none transition placeholder:text-[#7A869A] focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/20 ${hasError ? "border-[#DE350B]" : "border-[#DFE1E6]"}`;

  return (
    <div dir="rtl" className="rounded-lg bg-white px-8 py-10 text-right shadow-[0_4px_12px_rgba(9,30,66,0.15)]">
      <svg
        aria-label="اتلسیان"
        className="mx-auto h-10 w-10 text-[#0052CC]"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.16 4.05a1.1 1.1 0 0 1 1.68 0l11.03 19.32c.42.74-.11 1.66-.96 1.66h-7.7a1.1 1.1 0 0 1-.96-.56L16 20.51l-2.25 3.96a1.1 1.1 0 0 1-.96.56h-7.7c-.85 0-1.38-.92-.96-1.66L15.16 4.05Z"
          fill="currentColor"
        />
        <path d="m16 12.58-3.18 5.57h6.36L16 12.58Z" fill="white" />
      </svg>

      <h1 className="mt-6 text-center text-2xl font-semibold text-[#172B4D]">
        حساب کاربری خود را ایجاد کنید
      </h1>

      <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit}>
        {generalError && (
          <div role="alert" className="rounded border border-[#DE350B] bg-[#FFEBE6] px-3 py-2 text-sm text-[#BF2600]">
            {generalError}
          </div>
        )}

        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[#172B4D]">نام و نام خانوادگی</label>
          <input id="name" name="name" type="text" autoComplete="name" value={name} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} onChange={(event) => { setName(event.target.value); setErrors((current) => ({ ...current, name: undefined })); }} className={inputClass(Boolean(errors.name))} />
          {errors.name && <p id="name-error" className="mt-1.5 text-sm text-[#DE350B]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-[#172B4D]">ایمیل</label>
          <input id="signup-email" name="email" type="email" autoComplete="email" value={email} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "signup-email-error" : undefined} onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: undefined })); }} className={inputClass(Boolean(errors.email))} />
          {errors.email && <p id="signup-email-error" className="mt-1.5 text-sm text-[#DE350B]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="signup-password" className="mb-1.5 block text-sm font-medium text-[#172B4D]">رمز عبور</label>
          <div className="relative">
            <input id="signup-password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" value={password} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "signup-password-error" : undefined} onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: undefined })); }} className={`${inputClass(Boolean(errors.password))} pr-16`} />
            <button type="button" aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"} aria-pressed={showPassword} onClick={() => setShowPassword((current) => !current)} className="absolute inset-y-0 right-0 px-3 text-sm font-medium text-[#0052CC] hover:text-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]">{showPassword ? "پنهان" : "نمایش"}</button>
          </div>
          {errors.password && <p id="signup-password-error" className="mt-1.5 text-sm text-[#DE350B]">{errors.password}</p>}
        </div>

        <div>
          <label htmlFor="confirm-password" className="mb-1.5 block text-sm font-medium text-[#172B4D]">تکرار رمز عبور</label>
          <input id="confirm-password" name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" value={confirmPassword} aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? "confirm-password-error" : undefined} onChange={(event) => { setConfirmPassword(event.target.value); setErrors((current) => ({ ...current, confirmPassword: undefined })); }} className={inputClass(Boolean(errors.confirmPassword))} />
          {errors.confirmPassword && <p id="confirm-password-error" className="mt-1.5 text-sm text-[#DE350B]">{errors.confirmPassword}</p>}
        </div>

        <button type="submit" disabled={isLoading} className="w-full rounded bg-[#0052CC] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
          {isLoading ? "در حال ایجاد حساب..." : "ایجاد حساب کاربری"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-[#7A869A]">
        قبلاً حساب کاربری ساخته‌اید؟{" "}
        <Link href={`/login${linkQuery}`} className="text-[#0052CC] hover:underline">وارد شوید</Link>
      </p>
    </div>
  );
}
