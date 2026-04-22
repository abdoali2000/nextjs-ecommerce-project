import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";

export default async function handler(req, res) {
  // Only allow GET and POST methods
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    await dbConnect();

    if (req.method === "GET") {
      // Fetch all products
      const products = await Product.find({}).sort({ createdAt: -1 });
      return res.status(200).json(products);
    }

    if (req.method === "POST") {
      // Create a new product
      const { title, price, brand, category, image, stock, description } =
        req.body;

      // Validate required fields
      if (!title || !price || !brand || !category || !image) {
        return res.status(400).json({
          error:
            "Missing required fields: title, price, brand, category, image",
        });
      }

      const newProduct = new Product({
        title,
        price,
        brand,
        category,
        image,
        stock: stock || 10,
        description: description || "",
      });

      const savedProduct = await newProduct.save();
      return res.status(201).json({
        message: "Product created successfully",
        product: savedProduct,
      });
    }
  } catch (error) {
    console.error("Error in /api/products:", error);
    return res
      .status(500)
      .json({ error: "Internal server error", details: error.message });
  }
}
