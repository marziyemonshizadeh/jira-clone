"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  getUserProfileById,
  isEmailTakenByAnotherUser,
  updateUserProfileById,
  type UpdateUserProfileData,
  type UserProfileDto,
} from "@/lib/data/userDal";
import { PASSWORD_SALT_ROUNDS } from "@/lib/services/constants";
import { isMongoDuplicateKeyError } from "@/lib/services/helper";
import { getUser } from "@/lib/utils/authUtility";
import {
  updateProfileSchema,
  type UpdateProfileInput,
} from "@/lib/validations/userSchema";

export type UpdateProfileFlattenedError = ReturnType<
  typeof z.flattenError<z.infer<typeof updateProfileSchema>>
>;

export type UserActionResult<TData = UserProfileDto> =
  | {
      success: true;
      message: string;
      data: TData;
    }
  | {
      success: false;
      message: string | UpdateProfileFlattenedError;
    };

export async function updateProfileAction(
  rawInput: UpdateProfileInput,
): Promise<UserActionResult> {
  const sessionUser = await getUser();
  if (!sessionUser) {
    return {
      success: false,
      message: "برای ویرایش حساب کاربری ابتدا وارد شوید.",
    };
  }

  const parsed = updateProfileSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      success: false,
      message: z.flattenError(parsed.error),
    };
  }

  try {
    const existingProfile = await getUserProfileById(sessionUser._id);
    if (!existingProfile) {
      return {
        success: false,
        message: "حساب کاربری یافت نشد.",
      };
    }

    const isOAuthUser = existingProfile.provider !== "credentials";
    const { userName, email, firstName, lastName, career, image, password } =
      parsed.data;

    if (isOAuthUser && image !== undefined && image !== existingProfile.image) {
      return {
        success: false,
        message:
          "تصویر پروفایل برای حساب‌های متصل به سرویس‌های خارجی (OAuth) قابل ویرایش نیست.",
      };
    }

    if (isOAuthUser && email !== existingProfile.email) {
      return {
        success: false,
        message:
          "ایمیل برای حساب‌های متصل به سرویس‌های خارجی (OAuth) قابل تغییر نیست.",
      };
    }

    if (!isOAuthUser && email !== existingProfile.email) {
      const emailTaken = await isEmailTakenByAnotherUser(
        email,
        sessionUser._id,
      );
      if (emailTaken) {
        return {
          success: false,
          message: "این ایمیل قبلاً توسط کاربر دیگری ثبت شده است.",
        };
      }
    }

    const updatePayload: UpdateUserProfileData = {
      userName,
      firstName,
      lastName,
      career,
    };

    if (!isOAuthUser) {
      updatePayload.email = email;
      if (image !== undefined) {
        updatePayload.image = image || null;
      }
    }

    if (password && password.length > 0) {
      updatePayload.password = await bcrypt.hash(
        password,
        PASSWORD_SALT_ROUNDS,
      );
    }

    const updatedProfile = await updateUserProfileById(
      sessionUser._id,
      updatePayload,
    );

    if (!updatedProfile) {
      return {
        success: false,
        message: "به‌روزرسانی پروفایل انجام نشد.",
      };
    }

    revalidatePath("/profile");
    revalidatePath("/", "layout");

    return {
      success: true,
      message: "اطلاعات حساب کاربری با موفقیت به‌روزرسانی شد.",
      data: updatedProfile,
    };
  } catch (error) {
    if (isMongoDuplicateKeyError(error)) {
      return {
        success: false,
        message: "این ایمیل قبلاً ثبت شده است.",
      };
    }

    console.error("updateProfileAction error:", error);
    return {
      success: false,
      message: "خطایی در ذخیره‌سازی اطلاعات رخ داد. لطفاً دوباره تلاش کنید.",
    };
  }
}
