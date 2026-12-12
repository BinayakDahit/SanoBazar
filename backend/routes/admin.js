import { Router } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import requireAuth, { requireAdmin } from "../middleware/requireAuth.js";

const router = Router();
const orderStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
const productFields = ["slug", "name", "description", "price", "category", "imageUrl", "stock", "active"];

router.use(requireAuth, requireAdmin);

router.get("/overview", async (_req, res) => {
  const [products, orders, activeProducts, totalOrders, users, pendingOrders] = await Promise.all([
    Product.find().sort({ updatedAt: -1 }).limit(100).lean(),
    Order.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .populate("user", "name email")
      .lean(),
    Product.countDocuments({ active: true }),
    Order.countDocuments(),
    User.countDocuments(),
    Order.countDocuments({ status: "pending" }),
  ]);

  return res.json({
    stats: { products: activeProducts, orders: totalOrders, users, pendingOrders },
    products,
    orders,
  });
});

router.post("/products", async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ message: "Provide product details." });
  }
  const productInput = Object.fromEntries(
    Object.entries(body).filter(([field]) => productFields.includes(field))
  );
  if (Object.keys(productInput).length !== Object.keys(body).length) {
    return res.status(400).json({ message: "Provide valid product fields." });
  }

  const product = await Product.create(productInput);
  return res.status(201).json({ product });
});

router.patch("/products/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product id." });
  }

  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ message: "Provide product fields to update." });
  }
  const updates = Object.fromEntries(
    Object.entries(body).filter(([field]) => productFields.includes(field))
  );
  if (Object.keys(updates).length === 0 || Object.keys(updates).length !== Object.keys(body).length) {
    return res.status(400).json({ message: "Provide valid product fields to update." });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ product });
});

router.delete("/products/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid product id." });
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { active: false },
    { new: true, runValidators: true }
  );
  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ product });
});

router.patch("/orders/:id/status", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: "Invalid order id." });
  }
  if (!orderStatuses.includes(req.body?.status)) {
    return res.status(400).json({ message: "Provide a valid order status." });
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  ).populate("user", "name email");
  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  return res.json({ order });
});

export default router;
