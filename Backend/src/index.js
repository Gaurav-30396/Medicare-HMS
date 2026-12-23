
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./db/index.js";
import userRouter from "./routes/user.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";
import doctorRouter from "./routes/doctor.routes.js";
import appointmentRouter from "./routes/appointment.routes.js";
import adminRouter from "./routes/admin.routes.js";
import departmentRouter from "./routes/department.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://127.0.0.1:5500",
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
// Health Check Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "MediCare HMS Backend is running!"
    });
});
app.use("/api/v1/users", userRouter);
app.use("/api/v1/doctors", doctorRouter);
app.use("/api/v1/appointments", appointmentRouter);
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/departments", departmentRouter);

// Error handling middleware (routes ke baad)
app.use(errorHandler);

const PORT = process.env.PORT || 8000;

// Connect Database first, then start server
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Server startup failed:", error);
        process.exit(1);
    });
