import mongoose from "mongoose";

const connectDB = async () => {
    try {
        // mongodb atlas se connect krna
        const connectionInstance = await mongoose.connect(
            //.env se connection string leta hai.
            process.env.MONGODB_URI
        );

        console.log(
            `MongoDB connected: ${connectionInstance.connection.host}`
        );

    } catch (error) {
        console.log("MongoDB connection failed:", error);
        process.exit(1);
    }
};

export default connectDB;