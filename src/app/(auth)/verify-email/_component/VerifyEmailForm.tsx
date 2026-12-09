"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, KeyRound, Mail } from "lucide-react";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { sendOtpAction } from "@/lib/actions/authAction";
import {
  OTP_ERROR_MESSAGES,
  OTP_LENGTH,
  OTP_RESEND_COUNTDOWN_SECONDS,
} from "@/lib/services/constants";
import { getSafeContinueUrl } from "@/lib/services/helper";
import {
  sendOtpSchema,
  verifyOtpSchema,
  type SendOtpType,
  type VerifyOtpType,
} from "@/lib/validations/authSchema";

export default function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email")?.trim().toLowerCase() ?? "";
  const continueUrl = getSafeContinueUrl(searchParams.get("continue"));
  const linkQuery =
    continueUrl === "/" ? "" : `?continue=${encodeURIComponent(continueUrl)}`;

  const [step, setStep] = useState<"email" | "otp">(
    initialEmail ? "otp" : "email",
  );
  const [verifiedEmail, setVerifiedEmail] = useState(initialEmail);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const [isPending, startTransition] = useTransition();
  const [countdown, setCountdown] = useState(OTP_RESEND_COUNTDOWN_SECONDS);
  const canResend = countdown === 0;

  const emailForm = useForm<SendOtpType>({
    mode: "onSubmit",
    resolver: zodResolver(sendOtpSchema),
    defaultValues: { email: initialEmail },
  });

  const otpForm = useForm<VerifyOtpType>({
    mode: "onSubmit",
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: { email: initialEmail, otp: "" },
  });

  const otpValue = useWatch({ control: otpForm.control, name: "otp" }) ?? "";

  useEffect(() => {
    if (step === "otp" && countdown > 0) {
      const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [step, countdown]);

  const onRequestOtp = (data: SendOtpType) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    setStatusMessage(null);

    startTransition(async () => {
      const res = await sendOtpAction({ email: normalizedEmail });
      if (res.success) {
        setVerifiedEmail(normalizedEmail);
        otpForm.reset({ email: normalizedEmail, otp: "" });
        setStatusMessage({
          type: "success",
          text: res.message || "کد تایید با موفقیت ارسال شد.",
        });
        setCountdown(OTP_RESEND_COUNTDOWN_SECONDS);
        setStep("otp");
      } else {
        setStatusMessage({
          type: "error",
          text:
            typeof res.message === "string"
              ? res.message
              : "خطا در ارسال کد تایید.",
        });
      }
    });
  };

  const handleResendOtp = () => {
    if (!canResend || isPending) return;

    setStatusMessage(null);
    startTransition(async () => {
      const res = await sendOtpAction({ email: verifiedEmail });
      if (res.success) {
        setStatusMessage({
          type: "success",
          text: "کد تایید جدید ارسال شد.",
        });
        setCountdown(OTP_RESEND_COUNTDOWN_SECONDS);
        otpForm.setValue("otp", "");
      } else {
        setStatusMessage({
          type: "error",
          text:
            typeof res.message === "string"
              ? res.message
              : "خطا در ارسال مجدد کد.",
        });
      }
    });
  };

  const onVerifyOtp = (data: VerifyOtpType) => {
    setStatusMessage(null);

    startTransition(async () => {
      try {
        const result = await signIn("email-otp", {
          email: data.email.trim().toLowerCase(),
          otp: data.otp,
          redirect: false,
        });

        if (!result || result.error) {
          const errorMessage =
            (result?.code && OTP_ERROR_MESSAGES[result.code]) ||
            "کد تایید اشتباه است یا منقضی شده است.";
          setStatusMessage({
            type: "error",
            text: errorMessage,
          });
          return;
        }

        setStatusMessage({
          type: "success",
          text: "ورود موفقیت‌آمیز بود. در حال انتقال به داشبورد...",
        });
        router.push(continueUrl);
        router.refresh();
      } catch {
        setStatusMessage({
          type: "error",
          text: "خطایی در تایید کد رخ داد. لطفاً مجدداً تلاش کنید.",
        });
      }
    });
  };

  return (
    <div
      dir="rtl"
      className="rounded-xl border border-[#DFE1E6] bg-white px-8 py-10 text-right shadow-[0_4px_16px_rgba(9,30,66,0.12)]"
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

      <h1 className="mt-6 text-center text-2xl font-bold text-[#172B4D]">
        {step === "email" ? "ورود با ایمیل یک‌بار مصرف" : "تایید کد امنیتی"}
      </h1>

      <p className="mt-2 text-center text-sm leading-relaxed text-[#626F86]">
        {step === "email"
          ? "ایمیل کاری خود را وارد کنید تا کد ورود یک‌بار مصرف برای شما ارسال شود."
          : `کد ۶ رقمی ارسال‌شده به ${verifiedEmail} را وارد کنید.`}
      </p>

      {statusMessage && (
        <div
          role="alert"
          className={`mt-6 flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm transition-all ${
            statusMessage.type === "error"
              ? "border-[#DE350B] bg-[#FFEBE6] text-[#BF2600]"
              : "border-[#00875A] bg-[#E3FCEF] text-[#006644]"
          }`}
        >
          {statusMessage.type === "success" && (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {step === "email" && (
        <form
          onSubmit={emailForm.handleSubmit(onRequestOtp)}
          noValidate
          className="mt-8 space-y-5"
        >
          <div>
            <label
              htmlFor="email-input"
              className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
            >
              ایمیل حساب جیرا
            </label>
            <div className="relative">
              <input
                id="email-input"
                type="email"
                dir="ltr"
                autoFocus
                disabled={isPending}
                placeholder="you@company.com"
                {...emailForm.register("email")}
                className="h-11 w-full rounded-md border border-[#DFE1E6] bg-[#FAFBFC] px-3.5 pl-10 text-left text-sm text-[#172B4D] transition outline-none focus:border-[#0052CC] focus:bg-white focus:ring-2 focus:ring-[#0052CC]/20 disabled:cursor-not-allowed disabled:opacity-60"
              />
              <Mail className="pointer-events-none absolute top-3 left-3 h-5 w-5 text-[#7A869A]" />
            </div>
            {emailForm.formState.errors.email?.message && (
              <p className="mt-1.5 text-xs text-[#DE350B]">
                {emailForm.formState.errors.email.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="h-11 w-full rounded-md bg-[#0052CC] px-4 text-sm font-semibold text-white transition hover:bg-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "در حال ارسال کد..." : "دریافت کد تایید"}
          </button>
        </form>
      )}

      {step === "otp" && (
        <form
          onSubmit={otpForm.handleSubmit(onVerifyOtp)}
          noValidate
          className="mt-8 space-y-6"
        >
          <div className="flex flex-col items-center justify-center space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#626F86]">
              <KeyRound className="h-4 w-4 text-[#0052CC]" />
              <span>کد ۶ رقمی را وارد کنید</span>
            </div>

            <div dir="ltr" className="my-2">
              <Controller
                control={otpForm.control}
                name="otp"
                render={({ field }) => (
                  <InputOTP
                    maxLength={OTP_LENGTH}
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isPending}
                    autoFocus
                  >
                    <InputOTPGroup className="gap-2 sm:gap-2.5">
                      <InputOTPSlot
                        index={0}
                        className="h-12 w-11 rounded-md border-[#DFE1E6] text-lg font-bold shadow-xs focus:border-[#0052CC] sm:w-12"
                      />
                      <InputOTPSlot
                        index={1}
                        className="h-12 w-11 rounded-md border-[#DFE1E6] text-lg font-bold shadow-xs focus:border-[#0052CC] sm:w-12"
                      />
                      <InputOTPSlot
                        index={2}
                        className="h-12 w-11 rounded-md border-[#DFE1E6] text-lg font-bold shadow-xs focus:border-[#0052CC] sm:w-12"
                      />
                      <InputOTPSlot
                        index={3}
                        className="h-12 w-11 rounded-md border-[#DFE1E6] text-lg font-bold shadow-xs focus:border-[#0052CC] sm:w-12"
                      />
                      <InputOTPSlot
                        index={4}
                        className="h-12 w-11 rounded-md border-[#DFE1E6] text-lg font-bold shadow-xs focus:border-[#0052CC] sm:w-12"
                      />
                      <InputOTPSlot
                        index={5}
                        className="h-12 w-11 rounded-md border-[#DFE1E6] text-lg font-bold shadow-xs focus:border-[#0052CC] sm:w-12"
                      />
                    </InputOTPGroup>
                  </InputOTP>
                )}
              />
            </div>

            {otpForm.formState.errors.otp?.message && (
              <p className="text-xs text-[#DE350B]">
                {otpForm.formState.errors.otp.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending || otpValue.length !== OTP_LENGTH}
            className="h-11 w-full rounded-md bg-[#0052CC] px-4 text-sm font-semibold text-white transition hover:bg-[#0747A6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? "در حال بررسی..." : "تایید و ورود به جیرا"}
          </button>

          <div className="flex items-center justify-between border-t border-[#EBECF0] pt-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setStatusMessage(null);
                setStep("email");
              }}
              className="inline-flex items-center gap-1 font-medium text-[#626F86] hover:text-[#172B4D]"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              تغییر ایمیل
            </button>

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={!canResend || isPending}
              className="font-medium text-[#0052CC] hover:underline disabled:cursor-not-allowed disabled:text-[#7A869A]"
            >
              {canResend
                ? "ارسال مجدد کد"
                : `ارسال مجدد تا (${countdown} ثانیه)`}
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 flex items-center justify-center border-t border-[#EBECF0] pt-5 text-sm">
        <Link
          href={`/login${linkQuery}`}
          className="text-[#0052CC] hover:underline"
        >
          بازگشت به ورود با رمز عبور
        </Link>
      </div>
    </div>
  );
}
