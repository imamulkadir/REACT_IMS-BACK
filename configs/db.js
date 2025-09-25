import mongoose from "mongoose";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version

async function connectDB() {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected", connection.connection.host);

    return connection;
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    throw error;
  }
}

// Export the client and database for use in other files
export default connectDB;
