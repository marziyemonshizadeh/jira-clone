"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { signOut } from "@/lib/auth/auth";
import { connectToDB } from "@/lib/db";
import {
  AUTH_ROUTES,
  OTP_EXPIRY_MS,
  OTP_SALT_ROUNDS,
  PASSWORD_SALT_ROUNDS,
} from "@/lib/services/constants";
import { isMongoDuplicateKeyError } from "@/lib/services/helper";
import {
  sendOtpSchema,
  signupSchema,
  type SendOtpType,
} from "@/lib/validations/authSchema";
import UserModel from "../models/UserModel";
import { createToken } from "../utils/authUtility";
import { cookies } from "next/headers";

export type SignupInput = {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type AuthSafeData = {
  userName?: string;
  email?: string;
};

export type SignupFlattenedError = ReturnType<
  typeof z.flattenError<z.infer<typeof signupSchema>>
>;

export type AuthActionResult<TFlattened = SignupFlattenedError> =
  | {
      success: true;
      message?: string;
      data?: AuthSafeData;
    }
  | {
      success: false;
      message?: string | TFlattened;
      data?: AuthSafeData;
    };

export async function signupAction(
  rawInput: SignupInput,
): Promise<AuthActionResult<SignupFlattenedError>> {
  const result = signupSchema.safeParse(rawInput);
  if (!result.success) {
    return {
      success: false,
      message:
        z.flattenError(result.error) ||
        "خطایی در سمت سرور رخ داده است لطفا دوباره امتحان کنید",
      data: {
        userName: rawInput.userName,
        email: rawInput.email,
      },
    };
  }

  const { userName, email, password } = result.data;

  try {
    await connectToDB();

    const existingUser = await UserModel.findOne({ email }).lean();
    if (existingUser) {
      return {
        success: false,
        message:
          "این ایمیل قبلاً ثبت شده است برای ورود به سایت لطفا لاگین کنید..",
        data: {
          userName,
          email,
        },
      };
    }

    const hashedPassword = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS);
    const usersCount = await UserModel.countDocuments();
    const role = usersCount === 0 ? "Adminstrator" : "user";

    const user = await UserModel.create({
      userName,
      email,
      password: hashedPassword,
      role,
    });

    const token = createToken(user._id.toString());

    const cookiesStore = await cookies();

    cookiesStore.set("token", token, {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
    });

    return {
      success: true,
      message: "حساب کاربری با موفقیت ایجاد شد.",
      data: {
        userName,
        email,
      },
    };
  } catch (error) {
    if (isMongoDuplicateKeyError(error)) {
      return {
        success: false,
        message: "این ایمیل قبلاً ثبت شده است.",
        data: {
          userName,
          email,
        },
      };
    }

    console.error("Signup error:", error);
    return {
      success: false,
      message: "ایجاد حساب انجام نشد. لطفاً دوباره تلاش کنید.",
      data: {
        userName,
        email,
      },
    };
  }
}

export async function logout(): Promise<AuthActionResult> {
  try {
    await signOut({ redirect: false });
    revalidatePath(AUTH_ROUTES.HOME, "layout");

    return {
      success: true,
      message: "با موفقیت از حساب کاربری خارج شدید.",
    };
  } catch (error) {
    console.error("Logout error:", error);

    return {
      success: false,
      message: "خروج از حساب کاربری انجام نشد. لطفاً دوباره تلاش کنید.",
    };
  }
}

export async function sendOtpAction(
  rawInput: SendOtpType,
): Promise<AuthActionResult> {
  const result = sendOtpSchema.safeParse(rawInput);

  if (!result.success) {
    return {
      success: false,
      message: "ایمیل وارد شده نامعتبر است.",
      data: { email: rawInput.email },
    };
  }

  const { email } = result.data;

  try {
    await connectToDB();

    const user = await UserModel.findOne({ email });
    if (!user) {
      return {
        success: false,
        message: "کاربری با این ایمیل یافت نشد.",
        data: { email },
      };
    }

    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MS);

    const hashedOtp = await bcrypt.hash(generatedOtp, OTP_SALT_ROUNDS);

    user.otp = {
      code: hashedOtp,
      expiresAt,
    };
    await user.save();

    console.log(`[AUTH OTP] Code for ${email} is: ${generatedOtp}`);

    return {
      success: true,
      message: `کد تایید به ${email} ارسال شد.`,
      data: { email },
    };
  } catch (error) {
    console.error("sendOtpAction error:", error);
    return {
      success: false,
      message: "خطایی در ارسال کد تایید رخ داد. لطفاً مجدداً تلاش کنید.",
      data: { email },
    };
  }
}
