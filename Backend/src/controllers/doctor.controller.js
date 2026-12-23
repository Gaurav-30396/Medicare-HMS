
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
    generateAccessToken,
    generateRefreshToken
} from "../utils/generateToken.js";
import jwt from "jsonwebtoken";
import { Doctor } from "../models/doctor.model.js";
import { Department } from "../models/department.model.js";
import mongoose from "mongoose";


const createDoctor = asyncHandler(async (req, res) => {
    const { name, email, password, specialization, qualification, experience, departmentId } = req.body

    if (!name?.trim()) {
        throw new ApiError(400, "Name is required");
    }

    if (!email?.trim()) {
        throw new ApiError(400, "Email is required");
    }

    if (!password) {
        throw new ApiError(400, "Password is required");
    }

    if (!specialization?.trim()) {
        throw new ApiError(400, "Specialization is required");
    }

    if (!qualification?.trim()) {
        throw new ApiError(400, "Qualification is required");
    }
    if (!mongoose.Types.ObjectId.isValid(departmentId)) {
        throw new ApiError(400, "invalid objectID")

    }
    const department = await Department.findOne({
        _id: departmentId,
        isActive: true
    })
    if (!department) {
        throw new ApiError(404, "Department not found or inactive")
    }
    const normalizedEmail = email.trim().toLowerCase();
    const experienceNumber = Number(experience);

    if (
        experience === undefined ||
        experience === null ||
        experience === "" ||
        !Number.isFinite(experienceNumber) ||
        experienceNumber < 0
    ) {
        throw new ApiError(400, "Valid experience is required");
    }


    const existedUser = await User.findOne(
        {
            email: normalizedEmail

        }
    )
    if (existedUser) {
        throw new ApiError(409, "user already exist")
    }

    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        const user = await User.create([{
            name: name.trim(),
            email: normalizedEmail,
            password,
            role: "doctor"
        }], { session });

        const doctor = await Doctor.create([{
            userId: user[0]._id,
            specialization,
            qualification,
            experience: experienceNumber,
            department: department._id
        }], { session })
        const populatedDoctor = await Doctor.findById(doctor[0]._id)
            .populate("department", "name description")
            .session(session);

        await session.commitTransaction();
        return res.status(201).json({
            success: true,
            data: populatedDoctor,
            message: "Doctor created successfully"
        });

    } catch (error) {
        await session.abortTransaction();
        throw error;

    } finally {
        await session.endSession();
    }


})

const deactivateDoctor = asyncHandler(async (req, res) => {
    const { doctorId } = req.params

    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
        throw new ApiError(400, "Invalid doctor ID");
    }
    const doctor = await Doctor.findById(doctorId)

    if (!doctor) {
        throw new ApiError(404, "Doctor not found");
    }
    const user = await User.findById(doctor.userId)
    if (!user) {
        throw new ApiError(404, " user not found")
    }

    if (!doctor.isActive && !user.isActive) {
        return res.status(200).json({
            success: true,
            message: "Doctor is already inactive"
        });
    }
    const session = await mongoose.startSession();

    try {
        session.startTransaction();

        // Step 6: Update both documents
        doctor.isActive = false;
        user.isActive = false;
        user.refreshToken = null;

        // Step 7: Save both documents
        await doctor.save({ session });
        await user.save({ session });

        // Step 8: Commit transaction
        await session.commitTransaction();

        return res.status(200).json({
            success: true,
            message: "Doctor deactivated successfully"
        });

    } catch (error) {
        // If anything fails, rollback
        await session.abortTransaction();
        throw error;

    } finally {
        // Always close session
        await session.endSession();
    }



})
const getDoctors = asyncHandler(async (req, res) => {
    const doctors = await Doctor.find({
        isActive: true
    }).populate("userId", "name email")
    .populate("department", "name description")
    if (doctors.length === 0) {
        return res.status(200).json({
            success: true,
            message: "No doctor found",
            data: []
        })

    }
    return res.status(200)
        .json({
            success: true,
            message: "data fetched successfully",
            data: doctors
        })

})
export { createDoctor, deactivateDoctor, getDoctors };
