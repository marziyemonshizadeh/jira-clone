import mongoose from "mongoose";
import {
  PASSWORD_MIN_LENGTH,
  USERNAME_MIN_LENGTH,
} from "../services/constants";

const UserModelSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "نام کاربری الزامی است"],
    trim: true,
    minLength: [
      USERNAME_MIN_LENGTH,
      `نام کاربری حداقل باید ${USERNAME_MIN_LENGTH} کاراکتر داشته باشد`,
    ],
  },

  email: {
    type: String,
    required: [true, "ایمیل الزامی است"],
    trim: true,
    unique: true,
    lowercase: true,
  },

  image: {
    type: String,
    default: null,
  },
  firstName: {
    type: String,
    trim: true,
    default: "",
  },
  lastName: {
    type: String,
    trim: true,
    default: "",
  },
  career: {
    type: String,
    trim: true,
    default: "",
  },
  provider: {
    type: String,
    enum: ["credentials", "google", "github", "gitlab"],
    default: "credentials",
  },
  password: {
    type: String,
    required: false,
    minLength: PASSWORD_MIN_LENGTH,
    select: false,
  },

  otp: {
    code: { type: String, select: false },
    expiresAt: { type: Date, select: false },
  },

  emailVerified: {
    type: Boolean,
    default: false,
  },
});

const UserModel =
  mongoose.models.User || mongoose.model("User", UserModelSchema);

export default UserModel;
