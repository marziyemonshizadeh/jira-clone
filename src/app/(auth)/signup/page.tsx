import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import SignupForm from "@/app/(auth)/signup/_component/SignupForm";
import { getUser } from "@/lib/utils/authUtility";
import { AUTH_ROUTES } from "@/lib/services/constants";

export const metadata: Metadata = {
  title: "ایجاد حساب کاربری",
};

export default async function SignupPage() {
  const user = await getUser();
  if (user) {
    redirect(AUTH_ROUTES.HOME);
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F5F7] px-4 py-10">
      <div className="w-full max-w-100">
        <Suspense fallback={null}>
          <SignupForm />
        </Suspense>
      </div>
    </div>
  );
}
