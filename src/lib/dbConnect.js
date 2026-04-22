import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/demo";

// Store connection in global scope for serverless (connection reuse across invocations)
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  // Return existing connection if already connected
  if (cached.conn) {
    return cached.conn;
  }

  // Create new connection if promise doesn't exist
  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 5, // Suitable for serverless: each function has own pool
      minPoolSize: 1, // Don't keep too many idle connections
      maxIdleTimeMS: 30000, // Release unused connections after 30 seconds
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongoose) => {
        console.log("✅ Connected to MongoDB");
        return mongoose;
      })
      .catch((err) => {
        console.error("❌ MongoDB connection failed:", err.message);
        throw err;
      });
  }

  // Wait for connection promise and cache the result
  cached.conn = await cached.promise;
  return cached.conn;
}

export default dbConnect;
