"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { cookies } from "next/headers";
import { connectToDB } from "@/lib/db";
import {
  LoginModelType,
  loginSchema,
  signupSchema,
  sendOtpSchema,
  verifyOtpSchema,
  SendOtpType,
  VerifyOtpType,
} from "@/lib/validations/authSchema";
import UserModel from "../models/UserModel";
import { createToken } from "../utils/authUtility";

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

export type LoginFlattenedError = ReturnType<
  typeof z.flattenError<z.infer<typeof loginSchema>>
>;

export type AuthActionResult<
  TFlattened = SignupFlattenedError | LoginFlattenedError,
> =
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

function isMongoDuplicateKeyError(error: unknown): error is { code: number } {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === 11000
  );
}

export async function signupAction(
  rawInput: SignupInput,
): Promise<AuthActionResult<SignupFlattenedError>> {
  // rawInput
  // {
  //   userName: 'monshizademarziye@gmail.com',
  //   email: 'mo1nshizademarziye@gmail.com',
  //   password: 'qazwsxedc',
  //   confirmPassword: 'qazwsxedc'
  // }

  // parse =>{
  // success: true,
  // data: {}}
  const result = signupSchema.safeParse(rawInput);

  if (!result.success) {
    return {
      success: false,
      message: z.flattenError(result.error),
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
        message: "این ایمیل قبلاً ثبت شده است.",
        data: {
          userName,
          email,
        },
      };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await UserModel.create({
      userName,
      email,
      password: hashedPassword,
    });

    const token = createToken(String(user._id));

    console.log(token);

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

export async function loginAction(
  rawInput: LoginModelType,
): Promise<AuthActionResult<LoginFlattenedError>> {
  const result = loginSchema.safeParse(rawInput);

  if (!result.success) {
    return {
      success: false,
      message: z.flattenError(result.error),
      data: {
        email: rawInput.email,
      },
    };
  }

  const { email, password, rememberMe } = result.data;

  try {
    await connectToDB();

    const existingUser = await UserModel.findOne({ email })
      .select("+password")
      .lean();

    if (!existingUser || !existingUser.password) {
      return {
        success: false,
        message: "ایمیل یا رمز عبور نادرست است.",
        data: {
          email,
        },
      };
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!isPasswordValid) {
      return {
        success: false,
        message: "ایمیل یا رمز عبور نادرست است.",
        data: {
          email,
        },
      };
    }

    const token = createToken(String(existingUser._id));
    const cookiesStore = await cookies();
    const maxAge = rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 24 * 7;

    cookiesStore.set("token", token, {
      path: "/",
      httpOnly: true,
      maxAge,
    });

    return {
      success: true,
      message: "ورود با موفقیت انجام شد.",
      data: {
        email,
      },
    };
  } catch (error) {
    console.error("Login error:", error);
    return {
      success: false,
      message: "ورود انجام نشد. لطفاً دوباره تلاش کنید.",
      data: {
        email,
      },
    };
  }
}

export async function logout() {
  const cookiesStore = await cookies();

  cookiesStore.delete("token");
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

    // Generate 6 digit numeric code
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes validity

    const hashedOtp = await bcrypt.hash(generatedOtp, 10);

    user.otp = {
      code: hashedOtp,
      expiresAt,
    };
    await user.save();

    // Log the OTP for local dev/testing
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

export async function verifyEmailOtpAction(
  rawInput: VerifyOtpType,
): Promise<AuthActionResult> {
  const result = verifyOtpSchema.safeParse(rawInput);

  if (!result.success) {
    return {
      success: false,
      message: "کد تایید یا ایمیل نامعتبر است.",
      data: { email: rawInput.email },
    };
  }

  const { email, otp } = result.data;

  try {
    await connectToDB();

    const user = await UserModel.findOne({ email })
      .select("+otp.code +otp.expiresAt")
      .exec();

    if (!user || !user.otp || !user.otp.code) {
      return {
        success: false,
        message:
          "کد تاییدی یافت نشد یا منقضی شده است. لطفاً درخواست مجدد دهید.",
        data: { email },
      };
    }

    if (new Date() > new Date(user.otp.expiresAt)) {
      return {
        success: false,
        message: "کد تایید منقضی شده است. لطفاً کد جدید دریافت کنید.",
        data: { email },
      };
    }

    const isValidOtp = await bcrypt.compare(otp, user.otp.code);
    if (!isValidOtp) {
      return {
        success: false,
        message: "کد تایید وارد شده اشتباه است.",
        data: { email },
      };
    }

    user.emailVerified = true;
    user.otp = undefined;
    await user.save();

    const token = createToken(String(user._id));
    const cookiesStore = await cookies();

    cookiesStore.set("token", token, {
      path: "/",
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return {
      success: true,
      message: "ایمیل با موفقیت تایید شد و ورود انجام شد.",
      data: {
        userName: user.userName,
        email: user.email,
      },
    };
  } catch (error) {
    console.error("verifyEmailOtpAction error:", error);
    return {
      success: false,
      message: "خطایی در تایید کد رخ داد. لطفاً مجدداً تلاش کنید.",
      data: { email },
    };
  }
}
