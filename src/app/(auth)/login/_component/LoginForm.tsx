"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/common/Inputs/CustomInput";
import { AUTH_ROUTES, OAUTH_PROVIDER } from "@/lib/services/constants";
import { getSafeContinueUrl } from "@/lib/services/helper";
import { LoginModelType, loginSchema } from "@/lib/validations/authSchema";
import { LoginModel } from "./loginModel";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawContinueUrl = getSafeContinueUrl(searchParams.get("continue"));
  const continueUrl =
    rawContinueUrl === AUTH_ROUTES.LOGIN ||
    rawContinueUrl.startsWith(`${AUTH_ROUTES.LOGIN}?`)
      ? AUTH_ROUTES.HOME
      : rawContinueUrl;
  const linkQuery =
    continueUrl === AUTH_ROUTES.HOME
      ? ""
      : `?continue=${encodeURIComponent(continueUrl)}`;

  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginModelType>({
    mode: "onSubmit",
    resolver: zodResolver(loginSchema),
    defaultValues: LoginModel,
  });

  const {
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (data: LoginModelType) => {
    clearErrors("root");

    try {
      const result = await signIn("credentials", {
        email: data.email.trim().toLowerCase(),
        password: data.password,
        redirect: false,
      });

      if (!result || result.error) {
        setError("root.serverError", {
          type: "server",
          message: "ایمیل یا رمز عبور نادرست است.",
        });
        return;
      }

      router.push(continueUrl);
      router.refresh();
    } catch {
      setError("root.serverError", {
        type: "server",
        message: "ورود انجام نشد. لطفاً دوباره تلاش کنید.",
      });
    }
  };

  const generalError = errors.root?.serverError?.message;
  const passwordType = showPassword ? "text" : "password";
  const passwordToggle = (
    <button
      type="button"
      aria-label={showPassword ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
      aria-pressed={showPassword}
      onClick={() => setShowPassword((current) => !current)}
      className="text-sm font-medium text-[#0052CC] hover:text-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
    >
      {showPassword ? "پنهان" : "نمایش"}
    </button>
  );

  return (
    <div
      dir="rtl"
      className="rounded-lg bg-white px-8 py-10 text-right shadow-[0_4px_12px_rgba(9,30,66,0.15)]"
    >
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

      <FormProvider {...form}>
        <form
          className="mt-8 space-y-5"
          noValidate
          onSubmit={handleSubmit(onSubmit)}
        >
          {generalError && (
            <div
              role="alert"
              className="rounded border border-[#DE350B] bg-[#FFEBE6] px-3 py-2 text-sm text-[#BF2600]"
            >
              {generalError}
            </div>
          )}

          <FormInput
            name="email"
            label="ایمیل"
            type="email"
            autoComplete="email"
            isRowDirection={false}
          />

          <FormInput
            name="password"
            label="رمز عبور"
            type={passwordType}
            autoComplete="current-password"
            isRowDirection={false}
            className="pe-16"
            suffix={passwordToggle}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded bg-[#0052CC] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "در حال ورود..." : "ورود"}
          </button>
        </form>
      </FormProvider>
      <div className="text-neutral-500 text-sm text-center font-bold my-2">
        یا لاگین با:
      </div>


      <div className="my-2 space-y-2 ">
        <button
          onClick={() =>
          {
            console.log("test");
            signIn(OAUTH_PROVIDER.GOOGLE, { redirectTo: continueUrl })
          }
          }
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-white/10 bg-[#0d0d0d] px-4 py-2 text-sm font-medium text-white hover:border-white/20"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.805 12.23c0-.79-.07-1.55-.205-2.28H12v4.31h5.49a4.69 4.69 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.055-4.4 3.055-7.67Z"
              fill="#4285F4"
            />
            <path
              d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.91.61-2.07.98-3.47.98-2.67 0-4.94-1.8-5.75-4.22H2.84v2.64A10.23 10.23 0 0 0 12 22Z"
              fill="#34A853"
            />
            <path
              d="M6.25 13.73A6.15 6.15 0 0 1 5.93 12c0-.6.11-1.18.32-1.73V7.63H2.84A10.01 10.01 0 0 0 1.77 12c0 1.58.38 3.07 1.07 4.37l3.41-2.64Z"
              fill="#FBBC05"
            />
            <path
              d="M12 6.05c1.5 0 2.84.52 3.9 1.54l2.92-2.92C17.08 2.99 14.76 2 12 2a10.23 10.23 0 0 0-9.16 5.63l3.41 2.64C7.06 7.85 9.33 6.05 12 6.05Z"
              fill="#EA4335"
            />
          </svg>
          ورود با حساب گوگل
        </button>

        <button
          onClick={() =>
            signIn(OAUTH_PROVIDER.GITHUB, { redirectTo: continueUrl })
          }
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-white/10 bg-[#24292f] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#30363d]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current"
          >
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.3 9.41 7.88 10.94.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.69 1.26 3.35.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18A11.1 11.1 0 0 1 12 8.13c.98 0 1.96.13 2.88.38 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.12 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.78 1.08.78 2.18v3.22c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
          ورود با گیت‌هاب
        </button>

        <button
          onClick={() =>
            signIn(OAUTH_PROVIDER.GITLAB, { redirectTo: continueUrl })
          }
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-white/10 bg-[#24292f] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#30363d]"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-gitlab" viewBox="0 0 16 16">
            <path d="m15.734 6.1-.022-.058L13.534.358a.57.57 0 0 0-.563-.356.6.6 0 0 0-.328.122.6.6 0 0 0-.193.294l-1.47 4.499H5.025l-1.47-4.5A.572.572 0 0 0 2.47.358L.289 6.04l-.022.057A4.044 4.044 0 0 0 1.61 10.77l.007.006.02.014 3.318 2.485 1.64 1.242 1 .755a.67.67 0 0 0 .814 0l1-.755 1.64-1.242 3.338-2.5.009-.007a4.05 4.05 0 0 0 1.34-4.668Z"/>
          </svg>
          ورود با اکانت گیت لب
        </button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-sm">
        <Link
          href={`/verify-email${linkQuery}`}
          className="text-[#0052CC] hover:underline"
        >
          لاگین با ایمیل otp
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
