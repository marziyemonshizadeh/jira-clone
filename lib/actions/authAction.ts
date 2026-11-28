"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { cookies } from "next/headers";
import { connectToDB } from "@/lib/db";
import {
  LoginModelType,
  loginSchema,
  signupSchema,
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

export type AuthActionResult<TFlattened = SignupFlattenedError | LoginFlattenedError> =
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
  rawInput: SignupInput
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
  rawInput: LoginModelType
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

    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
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