import mongoose from "mongoose";

const UserModelSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: [true, "نام کاربری الزامی است"],
    trim: true,
    minLength: [3, "نام کاربری حداقل باید 3 کاراکتر داشته باشد"],
  },

  email: {
    type: String,
    required: [true, "ایمیل الزامی است"],
    trim: true,
    unique: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: [true, "گذرواژه الزامی است"],
    minLength: 8,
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
