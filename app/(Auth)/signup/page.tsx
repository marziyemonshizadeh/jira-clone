import type { Metadata } from "next";
import { Suspense } from "react";
import SignupForm from "@/app/(Auth)/signup/_component/SignupForm";

export const metadata: Metadata = {
  title: "ایجاد حساب کاربری",
};

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F4F5F7] px-4 py-10">
      <div className="w-full max-w-100">
        <Suspense fallback={null}>
          <SignupForm />
        </Suspense>
      </div>
    </main>
  );
}
