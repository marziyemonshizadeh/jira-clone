import jwt, { type JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import UserModel from "../models/UserModel";
import { connectToDB } from "../db";

const JWT_SECRET =
  process.env.JWT_SECRET || "fidbviqsdjdfnbijonoksffmevoperfmbine0e3eribmpkrwlmblvwe";

export interface AuthTokenPayload extends JwtPayload {
  userId: string;
}

function isAuthTokenPayload(
  payload: string | JwtPayload
): payload is AuthTokenPayload {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "userId" in payload &&
    typeof payload.userId === "string"
  );
}

export const createToken = (userId: string): string => {
  return jwt.sign(
    {
      userId,
    },
    JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

export const getUser = async () => {
  const cookiesStore = await cookies();

  const token = cookiesStore.get("token")?.value;

  if (!token) {
    return null;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (!isAuthTokenPayload(decoded)) {
      return null;
    }

    await connectToDB();

    const user = await UserModel.findById(decoded.userId);

    return user;
  } catch (err) {
    console.log(err);

    return null;
  }
};