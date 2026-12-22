import { z } from "zod";
import {
  PASSWORD_MIN_LENGTH,
  USERNAME_MIN_LENGTH,
} from "../services/constants";

export const PROFILE_IMAGE_MAX_BYTES = 500 * 1024;
export const PROFILE_IMAGE_ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
] as const;

const IMAGE_DATA_URL_REGEX =
  /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;

function isValidProfileImageValue(val: string | null | undefined): boolean {
  if (!val) return true;
  if (val.startsWith("/") || val.startsWith("https://")) {
    return val.length <= 2048;
  }
  if (IMAGE_DATA_URL_REGEX.test(val)) {
    const base64Part = val.split(",")[1] ?? "";
    const estimatedBytes = Math.ceil((base64Part.length * 3) / 4);
    return estimatedBytes <= PROFILE_IMAGE_MAX_BYTES;
  }
  return false;
}

export const updateProfileSchema = z.object({
  userName: z
    .string()
    .trim()
    .min(USERNAME_MIN_LENGTH, {
      error: `نام کاربری باید حداقل ${USERNAME_MIN_LENGTH} کاراکتر داشته باشد`,
    })
    .max(50, { error: "نام کاربری نباید بیشتر از ۵۰ کاراکتر باشد" }),

  email: z
    .email({ error: "لطفاً یک ایمیل معتبر وارد کنید." })
    .trim()
    .toLowerCase(),

  firstName: z
    .string()
    .trim()
    .max(50, { error: "نام نباید بیشتر از ۵۰ کاراکتر باشد" })
    .optional()
    .default(""),

  lastName: z
    .string()
    .trim()
    .max(50, { error: "نام خانوادگی نباید بیشتر از ۵۰ کاراکتر باشد" })
    .optional()
    .default(""),

  career: z
    .string()
    .trim()
    .max(80, { error: "حرفه نباید بیشتر از ۸۰ کاراکتر باشد" })
    .nullable()
    .optional()
    .transform((val) => val ?? ""),

  image: z.string().nullable().optional().refine(isValidProfileImageValue, {
    error: "فرمت یا حجم تصویر معتبر نیست (حداکثر ۵۰۰ کیلوبایت، PNG/JPEG/WEBP).",
  }),

  password: z
    .string()
    .optional()
    .default("")
    .refine((val) => val.length === 0 || val.length >= PASSWORD_MIN_LENGTH, {
      error: `گذرواژه باید حداقل ${PASSWORD_MIN_LENGTH} کاراکتر داشته باشد`,
    }),
});

export type UpdateProfileInput = z.input<typeof updateProfileSchema>;
export type UpdateProfileParsed = z.output<typeof updateProfileSchema>;
