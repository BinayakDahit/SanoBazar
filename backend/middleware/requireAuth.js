import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

export default function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Authentication required." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.auth = { userId: payload.sub, role: payload.role };
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

export async function requireAdmin(req, res, next) {
  if (!mongoose.isValidObjectId(req.auth.userId)) {
    return res.status(401).json({ message: "Invalid authentication token." });
  }

  const user = await User.findById(req.auth.userId).select("role");
  if (!user || user.role !== "admin") {
    return res.status(403).json({ message: "Administrator access required." });
  }

  return next();
}
