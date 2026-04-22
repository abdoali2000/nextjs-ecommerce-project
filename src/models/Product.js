import mongoose from "mongoose";

// Define Product schema - simple and beginner-friendly
const ProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      default: 10,
      min: 0,
    },
    description: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
  },
);

// Delete existing model if it exists (prevents "Cannot overwrite model" error during development)
// This is important for serverless environments where the module might be imported multiple times
export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
