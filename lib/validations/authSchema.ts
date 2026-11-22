import z from "zod";

export const signupSchema = z
  .object({
    userName: z
      .string()
      .trim()
      .min(3, { error: "نام باید حداقل 3 کاراکتر داشته باشد" }),

    email: z.email({ error: "لطفا ایمیل را وارد کنید." }).trim().toLowerCase().min(1, { error: "لطفا ایمیل را وارد کنید." }),

    password: z
      .string()
      .min(8, { error: "گذرواژه باید حداقل 8 کاراکتر داشته باشد" }),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "تکرار رمز عبور با رمز عبور یکسان نیست",
    path: ["confirmPassword"],
  });
