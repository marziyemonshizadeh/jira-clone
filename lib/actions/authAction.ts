"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectToDB } from "@/lib/db";
import { signupSchema } from "@/lib/validations/authSchema";
import UserModel from "../models/UserModel";
import { createToken } from "../utils/authUtility";
import { cookies } from "next/headers";

export type SignupInput = {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type SignupSafeData = {
  userName?: string;
  email?: string;
};

export type SignupFlattenedError = ReturnType<
  typeof z.flattenError<z.infer<typeof signupSchema>>
>;

export type SignupActionResult =
  | {
      success: true;
      message?: string;
      data?: SignupSafeData;
    }
  | {
      success: false;
      message?: string | SignupFlattenedError;
      data?: SignupSafeData;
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
): Promise<SignupActionResult> {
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

    const token = createToken(user._id);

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


export async function logout() {
  const cookiesStore = await cookies();

  cookiesStore.delete("token");
}