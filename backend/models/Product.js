import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 160 },
    description: { type: String, trim: true, maxlength: 2000, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      enum: ["men", "women", "shoes", "accessories"],
    },
    imageUrl: { type: String, trim: true, default: "" },
    stock: { type: Number, min: 0, default: 0, validate: Number.isInteger },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

productSchema.index({ category: 1, active: 1 });
productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
