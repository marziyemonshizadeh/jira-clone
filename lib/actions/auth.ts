"use server";

import { validateEmail, validatePassword } from "@/lib/validation";

export type SignupInput = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type SignupActionResult =
  | { ok: true }
  | {
      ok: false;
      message?: string;
      fieldErrors?: Partial<Record<keyof SignupInput, string>>;
    };

export async function signupAction(
  rawInput: SignupInput
): Promise<SignupActionResult> {
  const name = rawInput.name.trim();
  const email = rawInput.email.trim();
  const password = rawInput.password;
  const confirmPassword = rawInput.confirmPassword;

  const fieldErrors: Partial<Record<keyof SignupInput, string>> = {};

  if (!name) {
    fieldErrors.name = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
  }

  const emailError = validateEmail(email);
  if (emailError) {
    fieldErrors.email = emailError;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    fieldErrors.password = passwordError;
  }

  if (confirmPassword !== password) {
    fieldErrors.confirmPassword = "رمزهای عبور یکسان نیستند.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, fieldErrors };
  }

  try {
    // Replace this block with your actual database / auth provider signup logic
    // Example: await createUser({ name, email, password });

    return { ok: true };
  } catch (error) {
    const message =
      error instanceof Error && error.message
        ? error.message
        : "ایجاد حساب انجام نشد. لطفاً دوباره تلاش کنید.";

    return { ok: false, message };
  }
}