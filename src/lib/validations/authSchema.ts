import { z } from "zod";
import {
  OTP_LENGTH,
  PASSWORD_MIN_LENGTH,
  USERNAME_MIN_LENGTH,
} from "../services/constants";

export const signupSchema = z
  .object({
    userName: z
      .string()
      .trim()
      .min(USERNAME_MIN_LENGTH, {
        error: `نام باید حداقل ${USERNAME_MIN_LENGTH} کاراکتر داشته باشد`,
      }),

    email: z
      .email({ error: "لطفا ایمیل را وارد کنید." })
      .trim()
      .toLowerCase()
      .min(1, { error: "لطفا ایمیل را وارد کنید." }),

    password: z.string().min(PASSWORD_MIN_LENGTH, {
      error: `گذرواژه باید حداقل ${PASSWORD_MIN_LENGTH} کاراکتر داشته باشد`,
    }),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "تکرار رمز عبور با رمز عبور یکسان نیست",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.email("لطفاً یک ایمیل معتبر وارد کنید.").trim(),
  password: z.string().min(1, "وارد کردن رمز عبور الزامی است."),
});

export const verifyOtpSchema = z.object({
  email: z.email("لطفاً یک ایمیل معتبر وارد کنید.").trim().toLowerCase(),
  otp: z.string().length(OTP_LENGTH, `کد تایید باید ${OTP_LENGTH} رقم باشد.`),
});

export const sendOtpSchema = z.object({
  email: z.email("لطفاً یک ایمیل معتبر وارد کنید.").trim().toLowerCase(),
});

export type VerifyOtpType = z.infer<typeof verifyOtpSchema>;
export type SendOtpType = z.infer<typeof sendOtpSchema>;
export type SignUpModelType = z.infer<typeof signupSchema>;
export type LoginModelType = z.infer<typeof loginSchema>;
