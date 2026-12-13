import mongoose from "mongoose";

let dbConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("[MVCR] MONGODB_URI not set — running with authentic in-memory data fallback.");
    dbConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    dbConnected = true;
    console.log(`[MVCR] MongoDB connected: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    dbConnected = false;
    console.warn(`[MVCR] MongoDB unavailable (${err.message}). Serving authentic fallback data.`);
    return false;
  }
}

export function isDBConnected() {
  return dbConnected && mongoose.connection.readyState === 1;
}
