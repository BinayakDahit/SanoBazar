import "dotenv/config";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const products = [
  {
    slug: "men-shirt",
    name: "Men Shirt",
    price: 75,
    category: "men",
    imageUrl: "/images/Men_Shirt.png",
    description: "A classic everyday shirt.",
  },
  {
    slug: "men-jacket",
    name: "Men Jacket",
    price: 120,
    category: "men",
    imageUrl: "/images/Men_Jacket.jpg",
    description: "A versatile jacket for everyday wear.",
  },
  {
    slug: "women-top",
    name: "Women Top",
    price: 60,
    category: "women",
    imageUrl: "/images/Women_Top.jpg",
    description: "A comfortable everyday top.",
  },
  {
    slug: "women-dress",
    name: "Women Dress",
    price: 90,
    category: "women",
    imageUrl: "/images/Women_Dress.jpg",
    description: "A versatile dress for any occasion.",
  },
  {
    slug: "running-shoes",
    name: "Running Shoes",
    price: 110,
    category: "shoes",
    imageUrl: "/images/RunningShoes.jpg",
    description: "Lightweight shoes for running and training.",
  },
  {
    slug: "casual-shoes",
    name: "Casual Shoes",
    price: 95,
    category: "shoes",
    imageUrl: "/images/CasualShoes.jpg",
    description: "Comfortable shoes for everyday use.",
  },
  {
    slug: "wrist-watch",
    name: "Wrist Watch",
    price: 140,
    category: "accessories",
    imageUrl: "/images/WristWatch.png",
    description: "A simple wrist watch for everyday wear.",
  },
  {
    slug: "sunglasses",
    name: "Sunglasses",
    price: 45,
    category: "accessories",
    imageUrl: "/images/Sunglass.jpg",
    description: "Classic sunglasses for sunny days.",
  },
];

if (!process.env.MONGODB_URI) {
  throw new Error("Set MONGODB_URI in backend/.env before seeding products.");
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  await Product.bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: {
          $set: { ...product, active: true },
          $setOnInsert: { stock: 20 },
        },
        upsert: true,
      },
    }))
  );
  console.log(`Seeded ${products.length} products.`);
} catch (error) {
  console.error("Failed to seed products:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
