import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";
import mongoose from "mongoose";

export default async function handler(req, res) {
  const { id } = req.query;

  // Validate ID format
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  try {
    await dbConnect();

    // GET - Fetch single product
    if (req.method === "GET") {
      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      return res.status(200).json(product);
    }

    // PUT - Update product
    if (req.method === "PUT") {
      const { title, price, brand, category, image, stock, description } =
        req.body;

      const updateData = {};
      if (title !== undefined) updateData.title = title;
      if (price !== undefined) updateData.price = price;
      if (brand !== undefined) updateData.brand = brand;
      if (category !== undefined) updateData.category = category;
      if (image !== undefined) updateData.image = image;
      if (stock !== undefined) updateData.stock = stock;
      if (description !== undefined) updateData.description = description;

      const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      if (!updatedProduct) {
        return res.status(404).json({ error: "Product not found" });
      }

      return res.status(200).json({
        message: "Product updated successfully",
        product: updatedProduct,
      });
    }

    // DELETE - Remove product
    if (req.method === "DELETE") {
      const deletedProduct = await Product.findByIdAndDelete(id);

      if (!deletedProduct) {
        return res.status(404).json({ error: "Product not found" });
      }

      return res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct,
      });
    }

    // POST - Buy Product (subtract from stock and calculate total)
    if (req.method === "POST") {
      const { quantity } = req.body;

      if (!quantity || quantity <= 0) {
        return res
          .status(400)
          .json({ error: "Quantity must be greater than 0" });
      }

      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      // Check if stock is available
      if (product.stock < quantity) {
        return res.status(400).json({
          error: `Insufficient stock. Available: ${product.stock}, Requested: ${quantity}`,
        });
      }

      // Subtract from stock
      product.stock -= quantity;
      await product.save();

      // Calculate total price
      const totalPrice = product.price * quantity;

      // Log the purchase action
      console.log(
        `✅ Purchase successful: ${quantity} units of "${product.title}" (ID: ${id}) | Total: $${totalPrice} | Remaining stock: ${product.stock}`,
      );

      return res.status(200).json({
        message: "Purchase successful",
        quantity,
        unitPrice: product.price,
        totalPrice,
        remainingStock: product.stock,
        product,
      });
    }

    // Method not allowed
    return res.status(405).json({ error: "Method not allowed" });
  } catch (error) {
    console.error("Error in /api/products/[id]:", error);
    return res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
}
