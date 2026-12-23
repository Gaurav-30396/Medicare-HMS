import dotenv from "dotenv";
import connectDB from "../db/index.js";
import { User } from "../models/user.model.js";
import mongoose from "mongoose";

dotenv.config();

const createAdmin = async () => {
    try {
        await connectDB();

        console.log("Database connected successfully");
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            // Yahan error throw karna hai
            throw new Error("Admin credentials are missing");
        }
        const admin = await User.findOne({ role: "admin" });
        if (admin) {
            console.log("Admin already exists");
            return;
        }
        const normalizedEmail = ADMIN_EMAIL.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            throw new Error("This email is already registered with another account");
        }
        const newAdmin = await User.create({
            name: ADMIN_NAME,
            email: normalizedEmail,
            password: ADMIN_PASSWORD,
            role: "admin"
        });
        console.log("Admin created successfully:", newAdmin.email);

    } catch (error) {
        console.log("Admin creation failed:", error);
        process.exitCode = 1;
    }
    finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.connection.close();
        }
        console.log("Database connection closed")
    }
};
createAdmin();