import bcrypt from "bcryptjs";
import NextAuth, { CredentialsSignin, type DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { connectToDB } from "../db";
import UserModel from "../models/UserModel";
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
  code = "otp_not_found";
}

class OtpExpiredError extends CredentialsSignin {
  code = "otp_expired";
}

class OtpInvalidError extends CredentialsSignin {
  code = "otp_invalid";
}

const credentialsSchema = loginSchema;

const THIRTY_DAYS_SECONDS = 60 * 60 * 24 * 30;
const SEVEN_DAYS_MS = 1000 * 60 * 60 * 24 * 7;
const THIRTY_DAYS_MS = 1000 * 60 * 60 * 24 * 30;

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
    maxAge: THIRTY_DAYS_SECONDS,
  },
  pages: {
    signIn: "/login",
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
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.userName = user.userName ?? user.name ?? undefined;
        token.sessionExpiresAt =
          Date.now() + (user.rememberMe ? THIRTY_DAYS_MS : SEVEN_DAYS_MS);
      }

      if (
        typeof token.sessionExpiresAt === "number" &&
        Date.now() > token.sessionExpiresAt
      ) {
        return null;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user && typeof token.id === "string") {
        session.user.id = token.id;
        session.user.userName =
          typeof token.userName === "string"
            ? token.userName
            : (session.user.name ?? undefined);
      }

      return session;
    },
  },
});
