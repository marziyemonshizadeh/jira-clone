"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { validateEmail, validatePassword } from "@/lib/validation";

type FormErrors = {
  email?: string;
  password?: string;
};

function getSafeContinueUrl(value: string | null): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/";
  }

  return value;
}

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const continueUrl = getSafeContinueUrl(searchParams.get("continue"));
  const linkQuery =
    continueUrl === "/" ? "" : `?continue=${encodeURIComponent(continueUrl)}`;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [generalError, setGeneralError] = useState<string>();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGeneralError(undefined);

    const nextErrors: FormErrors = {
      email: validateEmail(email),
      password: validatePassword(password),
    };

    setErrors(nextErrors);

    if (nextErrors.email || nextErrors.password) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password,
          rememberMe,
        }),
      });

      if (response.status === 401) {
        setGeneralError("ایمیل یا رمز عبور نادرست است.");
        return;
      }

      if (!response.ok) {
        setGeneralError("ورود انجام نشد. لطفاً دوباره تلاش کنید.");
        return;
      }

      router.push(continueUrl);
      router.refresh();
    } catch {
      setGeneralError("ورود انجام نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setIsLoading(false);
    }
  }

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
        برای ادامه وارد شوید
      </h1>

      <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit}>
        {generalError && (
          <div
            role="alert"
            className="rounded border border-[#DE350B] bg-[#FFEBE6] px-3 py-2 text-sm text-[#BF2600]"
          >
            {generalError}
          </div>
        )}

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-[#172B4D]"
          >
            ایمیل
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) {
                setErrors((current) => ({ ...current, email: undefined }));
              }
            }}
            className={`w-full rounded border bg-white px-3 py-2.5 text-sm text-[#172B4D] outline-none transition placeholder:text-[#7A869A] focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/20 ${errors.email ? "border-[#DE350B]" : "border-[#DFE1E6]"}`}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-[#DE350B]">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium text-[#172B4D]"
          >
            رمز عبور
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password) {
                  setErrors((current) => ({ ...current, password: undefined }));
                }
              }}
              className={`w-full rounded border bg-white px-3 py-2.5 pr-16 text-sm text-[#172B4D] outline-none transition placeholder:text-[#7A869A] focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/20 ${errors.password ? "border-[#DE350B]" : "border-[#DFE1E6]"}`}
            />
            <button
              type="button"
              aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
              aria-pressed={showPassword}
              onClick={() => setShowPassword((current) => !current)}
              className="absolute inset-y-0 right-0 px-3 text-sm font-medium text-[#0052CC] hover:text-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
            >
              {showPassword ? "پنهان" : "نمایش"}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" className="mt-1.5 text-sm text-[#DE350B]">
              {errors.password}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            id="remember-me"
            name="rememberMe"
            type="checkbox"
            checked={rememberMe}
            onChange={(event) => setRememberMe(event.target.checked)}
            className="h-4 w-4 rounded border-[#DFE1E6] accent-[#0052CC] focus:ring-[#0052CC]"
          />
          <label htmlFor="remember-me" className="text-sm text-[#172B4D]">
            مرا به خاطر بسپار
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded bg-[#0052CC] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "در حال ورود..." : "ورود"}
        </button>
      </form>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm">
        <Link
          href={`/login/resetpassword${linkQuery}`}
          className="text-[#0052CC] hover:underline"
        >
          نمی‌توانید وارد شوید؟
        </Link>
        <span aria-hidden="true" className="text-[#7A869A]">
          •
        </span>
        <Link
          href={`/signup${linkQuery}`}
          className="text-[#0052CC] hover:underline"
        >
          ایجاد حساب کاربری
        </Link>
      </div>
    </div>
  );
}
