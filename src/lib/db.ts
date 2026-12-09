import mongoose from "mongoose";
import { DEFAULT_MONGODB_URI } from "./services/constants";

const MONGODB_URI = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;

export async function connectToDB() {
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (err) {
    console.error(err);
    throw err;
  }
}
