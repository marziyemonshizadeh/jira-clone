import bcrypt from "bcryptjs";
import NextAuth, { CredentialsSignin, type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import { connectToDB } from "../db";
import UserModel from "../models/UserModel";
import {
  AUTH_ROUTES,
  OAUTH_PROVIDER,
  OTP_ERROR_CODE,
  SESSION_SEVEN_DAYS_MS,
  SESSION_THIRTY_DAYS_MS,
  SESSION_THIRTY_DAYS_SECONDS,
  USERNAME_MIN_LENGTH,
} from "../services/constants";
import { isMongoDuplicateKeyError } from "../services/helper";
import { loginSchema, verifyOtpSchema } from "../validations/authSchema";

declare module "next-auth" {
  interface User {
    userName?: string;
    rememberMe?: boolean;
  }

  interface Session {
    user: {
      id: string;
      userName?: string;
    } & DefaultSession["user"];
  }
}

class OtpNotFoundError extends CredentialsSignin {
  code = OTP_ERROR_CODE.NOT_FOUND;
}

class OtpExpiredError extends CredentialsSignin {
  code = OTP_ERROR_CODE.EXPIRED;
}

class OtpInvalidError extends CredentialsSignin {
  code = OTP_ERROR_CODE.INVALID;
}

const credentialsSchema = loginSchema;

function buildSafeOAuthUserName(
  name: string | null | undefined,
  email: string,
): string {
  const emailPrefix = email.split("@")[0]?.trim() || "user";
  const candidate = name?.trim() || emailPrefix;

  if (candidate.length >= USERNAME_MIN_LENGTH) {
    return candidate;
  }

  if (emailPrefix.length >= USERNAME_MIN_LENGTH) {
    return emailPrefix;
  }

  return candidate.padEnd(USERNAME_MIN_LENGTH, "_");
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: SESSION_THIRTY_DAYS_SECONDS,
  },
  pages: {
    signIn: AUTH_ROUTES.LOGIN,
  },
  providers: [
    // Credentials auth
    Credentials({
      id: "credentials",
      name: "next auth credentials auth",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "jsmith@example.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // اعتبارسنجی داده های ورودی-سمت سرور
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }
        // استخراج اطلاعات از داده های ورودی
        const email = parsed.data.email.trim().toLowerCase();
        const { password } = parsed.data;
        // اتصال به پایگاه داده
        await connectToDB();
        // دریافت کاربر از پایگاه داده
        const user = await UserModel.findOne({ email }).select("+password");
        if (!user || !user.password) {
          return null;
        }
        // بررسی هش گذرواژه
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
          return null;
        }
        // بازگرداندن اطلاعات کاربر
        return {
          id: user._id.toString(),
          name: user.userName,
          userName: user.userName,
          email: user.email,
        };
      },
    }),

    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),

    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),

    // OTP auth
    Credentials({
      id: "email-otp",
      name: "Email OTP",
      credentials: {
        email: { label: "Email", type: "email" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        const parsed = verifyOtpSchema.safeParse(credentials);
        if (!parsed.success) {
          throw new OtpInvalidError();
        }

        const { email, otp } = parsed.data;

        await connectToDB();

        const user = await UserModel.findOne({ email })
          .select("+otp.code +otp.expiresAt")
          .exec();

        if (!user || !user.otp || !user.otp.code) {
          throw new OtpNotFoundError();
        }

        if (new Date() > new Date(user.otp.expiresAt)) {
          throw new OtpExpiredError();
        }

        const isValidOtp = await bcrypt.compare(otp, user.otp.code);
        if (!isValidOtp) {
          throw new OtpInvalidError();
        }

        user.emailVerified = true;
        user.otp = undefined;
        await user.save();

        return {
          id: user._id.toString(),
          name: user.userName,
          userName: user.userName,
          email: user.email,
          rememberMe: false,
        };
      },
    }),
  ],
  callbacks: {
    signIn: async ({ user, account }) => {
      if (
        account?.provider === OAUTH_PROVIDER.GITHUB ||
        account?.provider === OAUTH_PROVIDER.GOOGLE
      ) {
        const normalizedEmail = user.email?.trim().toLowerCase();
        if (!normalizedEmail) {
          return false;
        }

        await connectToDB();

        let dbUser = await UserModel.findOne({ email: normalizedEmail });

        if (!dbUser) {
          try {
            dbUser = await UserModel.create({
              userName: buildSafeOAuthUserName(user.name, normalizedEmail),
              email: normalizedEmail,
              image: user.image ?? null,
              emailVerified: true,
            });
          } catch (error) {
            if (!isMongoDuplicateKeyError(error)) {
              throw error;
            }
            dbUser = await UserModel.findOne({ email: normalizedEmail });
            if (!dbUser) {
              throw error;
            }
          }
        } else {
          let needsSave = false;
          if (!dbUser.emailVerified) {
            dbUser.emailVerified = true;
            needsSave = true;
          }
          if (!dbUser.image && user.image) {
            dbUser.image = user.image;
            needsSave = true;
          }
          if (needsSave) {
            await dbUser.save();
          }
        }

        user.id = dbUser._id.toString();
        user.userName = dbUser.userName;
        user.email = dbUser.email;
        user.image = dbUser.image ?? user.image ?? null;
      }

      return true;
    },
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.userName = user.userName ?? user.name ?? undefined;
        token.picture = user.image ?? token.picture;
        token.sessionExpiresAt =
          Date.now() +
          (user.rememberMe ? SESSION_THIRTY_DAYS_MS : SESSION_SEVEN_DAYS_MS);
      }

      if (
        typeof token.sessionExpiresAt === "number" &&
        Date.now() > token.sessionExpiresAt
      ) {
        return null;
      }

      return token;
    },
    session: async ({ session, token }) => {
      if (session.user && typeof token.id === "string") {
        session.user.id = token.id;
        session.user.userName =
          typeof token.userName === "string"
            ? token.userName
            : (session.user.name ?? undefined);
      }

      return session;
    },
    redirect: async ({ url, baseUrl }) => {
      if (url.startsWith("/")) {
        return url === AUTH_ROUTES.LOGIN ||
          url.startsWith(`${AUTH_ROUTES.LOGIN}?`)
          ? baseUrl
          : `${baseUrl}${url}`;
      }

      try {
        const parsedUrl = new URL(url);
        if (parsedUrl.origin === baseUrl) {
          return parsedUrl.pathname === AUTH_ROUTES.LOGIN ? baseUrl : url;
        }
      } catch {
        return baseUrl;
      }

      return baseUrl;
    },
  },
});
