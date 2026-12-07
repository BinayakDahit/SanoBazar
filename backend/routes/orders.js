import { Router } from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  const orders = await Order.find({ user: req.auth.userId }).sort({ createdAt: -1 }).lean();
  return res.json({ orders });
});

router.post("/", async (req, res) => {
  const { items, shippingAddress } = req.body || {};

  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return res.status(400).json({ message: "An order must contain between 1 and 50 items." });
  }

  const quantities = new Map();
  for (const item of items) {
    if (
      !item ||
      typeof item.productId !== "string" ||
      !mongoose.isValidObjectId(item.productId) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 99
    ) {
      return res.status(400).json({ message: "Each item needs a valid productId and quantity from 1 to 99." });
    }

    const productId = item.productId;
    quantities.set(productId, (quantities.get(productId) || 0) + item.quantity);
  }

  if ([...quantities.values()].some((quantity) => quantity > 99)) {
    return res.status(400).json({ message: "The quantity for a product cannot exceed 99." });
  }

  const products = await Product.find({
    _id: { $in: [...quantities.keys()] },
    active: true,
  });

  if (products.length !== quantities.size) {
    return res.status(400).json({ message: "One or more products are unavailable." });
  }

  const orderItems = products.map((product) => ({
    product: product._id,
    name: product.name,
    price: product.price,
    quantity: quantities.get(product.id),
  }));
  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = await Order.create({
    user: req.auth.userId,
    items: orderItems,
    total,
    shippingAddress,
  });

  return res.status(201).json({ order });
});

export default router;
