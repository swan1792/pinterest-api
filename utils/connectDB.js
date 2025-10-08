import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    console.log("Connecting to MongoDB with URI:", uri ? "Loaded ✅" : "❌ Undefined");

    if (!uri) {
      throw new Error("MONGO_URI is undefined. Check your .env file.");
    }

    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MONGODB CONNECTION ERROR", error);
    process.exit(1);
  }
};

export default connectDB;
