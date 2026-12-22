import jwt from "jsonwebtoken";

import { auth } from "@/lib/auth/auth";
import { connectToDB } from "../db";
import UserModel from "../models/UserModel";

export interface AuthUser {
  _id: string;
  userName: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
}

interface LeanUserDoc {
  _id: { toString(): string };
  userName: string;
  email: string;
  emailVerified?: boolean;
  image?: string | null;
}

export const getUser = async (): Promise<AuthUser | null> => {
  const session = await auth();

  if (!session?.user?.id) {
    return null;
  }

  try {
    await connectToDB();
    const user = await UserModel.findById(session.user.id)
      .select("userName email emailVerified image")
      .lean<LeanUserDoc | null>();

    if (!user) {
      return null;
    }

    return {
      _id: user._id.toString(),
      userName: user.userName,
      email: user.email,
      emailVerified: Boolean(user.emailVerified),
      image: user.image ?? null,
    };
  } catch (err) {
    console.error("getUser error:", err);
    return null;
  }
};

export const createToken = (userId: string): string => {
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET environment variable is not configured.");
  }

  return jwt.sign(
    {
      userId,
    },
    jwtSecret,
    {
      expiresIn: "7d",
    },
  );
};
