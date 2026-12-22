import "server-only";

import { connectToDB } from "@/lib/db";
import UserModel from "@/lib/models/UserModel";
import type { OAuthProvider } from "@/lib/services/constants";

export type AuthProviderType = "credentials" | OAuthProvider;

export interface UserProfileDto {
  _id: string;
  userName: string;
  email: string;
  firstName: string;
  lastName: string;
  career: string;
  image: string | null;
  provider: AuthProviderType;
  emailVerified: boolean;
  hasPassword: boolean;
}

export interface UpdateUserProfileData {
  userName?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  career?: string;
  image?: string | null;
  password?: string;
}

interface LeanUserProfileDoc {
  _id: { toString(): string };
  userName: string;
  email: string;
  firstName?: string;
  lastName?: string;
  career?: string;
  image?: string | null;
  provider?: AuthProviderType;
  emailVerified?: boolean;
  password?: string;
}

function mapToUserProfileDto(doc: LeanUserProfileDoc): UserProfileDto {
  return {
    _id: doc._id.toString(),
    userName: doc.userName,
    email: doc.email,
    firstName: doc.firstName ?? "",
    lastName: doc.lastName ?? "",
    career: doc.career ?? "",
    image: doc.image ?? null,
    provider: doc.provider ?? "credentials",
    emailVerified: Boolean(doc.emailVerified),
    hasPassword: Boolean(doc.password),
  };
}

export async function getUserProfileById(
  userId: string,
): Promise<UserProfileDto | null> {
  try {
    await connectToDB();
    const user = await UserModel.findById(userId)
      .select(
        "userName email firstName lastName career image provider emailVerified +password",
      )
      .lean<LeanUserProfileDoc | null>();

    if (!user) {
      return null;
    }

    return mapToUserProfileDto(user);
  } catch (error) {
    console.error("getUserProfileById error:", error);
    return null;
  }
}

export async function isEmailTakenByAnotherUser(
  email: string,
  excludeUserId: string,
): Promise<boolean> {
  await connectToDB();
  const existing = await UserModel.findOne({
    email: email.trim().toLowerCase(),
    _id: { $ne: excludeUserId },
  })
    .select("_id")
    .lean();

  return Boolean(existing);
}

export async function updateUserProfileById(
  userId: string,
  data: UpdateUserProfileData,
): Promise<UserProfileDto | null> {
  await connectToDB();

  const updated = await UserModel.findByIdAndUpdate(
    userId,
    { $set: data },
    { new: true, runValidators: true },
  )
    .select(
      "userName email firstName lastName career image provider emailVerified +password",
    )
    .lean<LeanUserProfileDoc | null>();

  if (!updated) {
    return null;
  }

  return mapToUserProfileDto(updated);
}
