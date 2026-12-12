import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";

const { MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!MONGODB_URI || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  throw new Error("Set MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD in backend/.env.");
}
if (ADMIN_PASSWORD.length < 8 || ADMIN_PASSWORD.length > 72) {
  throw new Error("ADMIN_PASSWORD must be between 8 and 72 characters.");
}
if (ADMIN_PASSWORD === "change-this-to-a-strong-password") {
  throw new Error("Replace the example ADMIN_PASSWORD with a private password before creating an administrator.");
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ADMIN_EMAIL.trim())) {
  throw new Error("ADMIN_EMAIL must be a valid email address.");
}

try {
  await mongoose.connect(MONGODB_URI);
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const user = await User.findOneAndUpdate(
    { email },
    {
      name: ADMIN_NAME.trim(),
      email,
      password: await bcrypt.hash(ADMIN_PASSWORD, 12),
      role: "admin",
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  console.log(`Administrator account ready: ${user.email}`);
} catch (error) {
  console.error("Failed to create administrator:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
