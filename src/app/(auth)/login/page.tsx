import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import LoginForm from "@/app/(auth)/login/_component/LoginForm";
import { AUTH_ROUTES } from "@/lib/services/constants";
import { getUser } from "@/lib/utils/authUtility";

export const metadata: Metadata = {
  title: "لاگین حساب کاربری",
};

export default async function LoginPage() {
  const user = await getUser();
  if (user) {
    redirect(AUTH_ROUTES.HOME);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F4F5F7] px-4 py-10">
      <div className="w-full max-w-100">
        <Suspense fallback={null}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
