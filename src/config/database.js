import mongoose from "mongoose";

const connectDB = async () => {
   const conn = await mongoose.connect
   (process.env.MONGODB_URI);
   console.log(`MongoDB connected: ${conn.connectionz.host}`);
};

export default connectDB;
