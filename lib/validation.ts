export function validateEmail(email: string): string | undefined {
  const normalizedEmail = email.trim();

  if (!normalizedEmail) {
    return "لطفاً ایمیل خود را وارد کنید.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return "لطفاً یک ایمیل معتبر وارد کنید.";
  }
}

export function validatePassword(password: string): string | undefined {
  if (!password) {
    return "لطفاً رمز عبور خود را وارد کنید.";
  }

  if (password.length < 8) {
    return "رمز عبور باید حداقل ۸ کاراکتر باشد.";
  }
}
