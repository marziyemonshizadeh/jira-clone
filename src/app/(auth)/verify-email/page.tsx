import type { Metadata } from "next";
import { Suspense } from "react";
import VerifyEmailForm from "./_component/VerifyEmailForm";

export const metadata: Metadata = {
  title: "تایید ایمیل و ورود با کد یک‌بار مصرف",
};

export default function VerifyEmailPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F5F7] px-4 py-10">
      <div className="w-full max-w-100">
        <Suspense fallback={null}>
          <VerifyEmailForm />
        </Suspense>
      </div>
    </div>
  );
}
