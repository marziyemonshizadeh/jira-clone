"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormInput } from "@/components/common/Inputs/CustomInput";
import { getSafeContinueUrl } from "@/lib/services/helper/helper";
import { LoginModelType, loginSchema } from "@/lib/validations/authSchema";
import { loginAction } from "@/lib/actions/authAction";
import { LoginModel } from "./loginModel";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const continueUrl = getSafeContinueUrl(searchParams.get("continue"));
  const linkQuery =
    continueUrl === "/" ? "" : `?continue=${encodeURIComponent(continueUrl)}`;

  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginModelType>({
    mode: "onSubmit",
    resolver: zodResolver(loginSchema),
    defaultValues: LoginModel,
  });

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (data: LoginModelType) => {
    clearErrors("root");

    try {
      const result = await loginAction({
        email: data.email.trim(),
        password: data.password,
        rememberMe: data.rememberMe,
      });

      if (!result.success) {
        if (typeof result.message === "object" && result.message !== null) {
          const { fieldErrors, formErrors } = result.message;

          if (fieldErrors) {
            (Object.keys(fieldErrors) as Array<keyof LoginModelType>).forEach(
              (field) => {
                const fieldMessage = fieldErrors[field]?.[0];
                if (fieldMessage) {
                  setError(field, { type: "server", message: fieldMessage });
                }
              },
            );
          }

          if (formErrors?.length) {
            setError("root.serverError", {
              type: "server",
              message: formErrors.join(" "),
            });
          }
        } else if (typeof result.message === "string" && result.message) {
          setError("root.serverError", {
            type: "server",
            message: result.message,
          });
        }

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

          <Controller
            control={control}
            name="rememberMe"
            render={({ field }) => (
              <div className="flex items-center gap-2">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={field.value}
                  onChange={(event) => field.onChange(event.target.checked)}
                  className="h-4 w-4 rounded border-[#DFE1E6] accent-[#0052CC] focus:ring-[#0052CC]"
                />
                <label htmlFor="remember-me" className="text-sm text-[#172B4D]">
                  مرا به خاطر بسپار
                </label>
              </div>
            )}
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
