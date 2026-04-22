import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";

const DUMMY_PRODUCTS = [
  {
    title: "Wireless Headphones",
    price: 79.99,
    brand: "AudioPro",
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=Wireless+Headphones",
    stock: 50,
    description: "High-quality wireless headphones with noise cancellation",
  },
  {
    title: "USB-C Charging Cable",
    price: 14.99,
    brand: "TechCable",
    category: "Accessories",
    image: "https://via.placeholder.com/300x300?text=USB-C+Cable",
    stock: 200,
    description: "Durable 2-meter USB-C charging cable",
  },
  {
    title: "Mechanical Keyboard",
    price: 129.99,
    brand: "KeyMaster",
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=Mechanical+Keyboard",
    stock: 30,
    description: "RGB mechanical keyboard with custom switches",
  },
  {
    title: "Wireless Mouse",
    price: 39.99,
    brand: "MouseTech",
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=Wireless+Mouse",
    stock: 100,
    description: "Ergonomic wireless mouse with long battery life",
  },
  {
    title: "4K Webcam",
    price: 159.99,
    brand: "CamPro",
    category: "Electronics",
    image: "https://via.placeholder.com/300x300?text=4K+Webcam",
    stock: 25,
    description: "Professional 4K webcam with auto-focus",
  },
  {
    title: "Laptop Stand",
    price: 49.99,
    brand: "DeskPro",
    category: "Accessories",
    image: "https://via.placeholder.com/300x300?text=Laptop+Stand",
    stock: 60,
    description: "Adjustable aluminum laptop stand for better ergonomics",
  },
  {
    title: "USB Hub",
    price: 34.99,
    brand: "ConnectHub",
    category: "Accessories",
    image: "https://via.placeholder.com/300x300?text=USB+Hub",
    stock: 80,
    description: "7-port USB hub with fast charging",
  },
  {
    title: "Portable SSD 1TB",
    price: 129.99,
    brand: "StorageTech",
    category: "Storage",
    image: "https://via.placeholder.com/300x300?text=Portable+SSD",
    stock: 40,
    description: "Fast portable SSD with 1TB storage capacity",
  },
];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST method allowed" });
  }

  try {
    await dbConnect();

    // Check if products already exist
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      return res.status(200).json({
        message: `Database already has ${existingProducts} products. Skipping seed.`,
        skipped: true,
      });
    }

    // Insert dummy products
    const insertedProducts = await Product.insertMany(DUMMY_PRODUCTS);

    return res.status(201).json({
      message: "✅ Seed completed successfully!",
      count: insertedProducts.length,
      products: insertedProducts,
    });
  } catch (error) {
    console.error("Error in /api/seed:", error);
    return res.status(500).json({
      error: "Seed failed",
      details: error.message,
    });
  }
}
