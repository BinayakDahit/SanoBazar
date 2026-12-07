import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

function createToken(user) {
  return jwt.sign({ role: user.role }, process.env.JWT_SECRET, {
    subject: user.id,
    expiresIn: "7d",
  });
}

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body || {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72
  ) {
    return res.status(400).json({
      message: "Provide a name, valid email, and password between 8 and 72 characters.",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name: name.trim(), email: email.trim().toLowerCase(), password: hashedPassword });

  return res.status(201).json({ user: publicUser(user), token: createToken(user) });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  return res.json({ user: publicUser(user), token: createToken(user) });
});

router.get("/me", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.auth.userId)) {
    return res.status(401).json({ message: "Invalid authentication token." });
  }

  const user = await User.findById(req.auth.userId);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  return res.json({ user: publicUser(user) });
});

export default router;
