export const WORKSPACE_PLANS = ["FREE", "PRO", "ENTERPRISE"] as const;
export type WorkspacePlan = (typeof WORKSPACE_PLANS)[number];

export const WORKSPACE_PLAN = {
  FREE: "FREE",
  PRO: "PRO",
  ENTERPRISE: "ENTERPRISE",
} as const satisfies Record<WorkspacePlan, WorkspacePlan>;

export const DEFAULT_CUSTOM_JOB_TITLES = [
  "Product Manager",
  "Frontend",
  "Backend",
  "QA",
] as const;

export const AUTH_ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  SIGNUP: "/signup",
  VERIFY_EMAIL: "/verify-email",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",
} as const;

export const OAUTH_PROVIDERS = ["google", "github","gitlab"] as const;
export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number];

export const OAUTH_PROVIDER = {
  GOOGLE: "google",
  GITHUB: "github",
  GITLAB: "gitlab",
} as const satisfies Record<"GOOGLE" | "GITHUB"| "GITLAB", OAuthProvider>;

export const SESSION_THIRTY_DAYS_SECONDS = 60 * 60 * 24 * 30;
export const SESSION_SEVEN_DAYS_MS = 1000 * 60 * 60 * 24 * 7;
export const SESSION_THIRTY_DAYS_MS = 1000 * 60 * 60 * 24 * 30;

export const USERNAME_MIN_LENGTH = 3;
export const PASSWORD_MIN_LENGTH = 8;
export const OTP_LENGTH = 6;

export const PASSWORD_SALT_ROUNDS = 12;
export const OTP_SALT_ROUNDS = 10;
export const OTP_EXPIRY_MS = 5 * 60 * 1000;
export const OTP_RESEND_COUNTDOWN_SECONDS = 60;

export const OTP_ERROR_CODE = {
  NOT_FOUND: "otp_not_found",
  EXPIRED: "otp_expired",
  INVALID: "otp_invalid",
} as const;

export const OTP_ERROR_MESSAGES: Record<string, string> = {
  [OTP_ERROR_CODE.NOT_FOUND]:
    "کد تاییدی یافت نشد یا منقضی شده است. لطفاً درخواست مجدد دهید.",
  [OTP_ERROR_CODE.EXPIRED]:
    "کد تایید منقضی شده است. لطفاً کد جدید دریافت کنید.",
  [OTP_ERROR_CODE.INVALID]: "کد تایید وارد شده اشتباه است.",
};


export const PRIORITY_DATA = [
  {
    value: 1,
    label: "نرمال",
    color: "warning" as const,
  },
  {
    value: 2,
    label: "زیاد",
    color: "success" as const,
  },
  {
    value: 3,
    label: "فوری",
    color: "destructive" as const,
  },
];



export const MONGO_DUPLICATE_KEY_ERROR_CODE = 11000;

export const DEFAULT_MONGODB_URI = "mongodb://localhost:27017/sprint-board";

export const DEFAULT_USER_AVATAR = "/blank.png";
