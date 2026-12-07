import { Router } from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const router = Router();

router.get("/", async (req, res) => {
  const filter = { active: true };
  const category = typeof req.query.category === "string" ? req.query.category.trim().toLowerCase() : "";
  const search = typeof req.query.search === "string" ? req.query.search.trim() : "";

  if (category) filter.category = category;
  if (search) filter.name = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

  const products = await Product.find(filter).sort({ createdAt: -1 }).limit(100).lean();
  return res.json({ products });
});

router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product id." });
  }

  const product = await Product.findOne({ _id: req.params.id, active: true }).lean();
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ product });
});

export default router;
