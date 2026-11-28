import mongoose from "mongoose";

const MONGODB_URI =  process.env.MONGODB_URI ||"mongodb://localhost:27017/sprint-board";

export async function connectToDB() {
  try {
    await mongoose.connect(MONGODB_URI);
  } catch (err) {
    console.error(err);
    throw err;
  }
}
