import { Appointment } from "../models/appointment.model.js";
import { Doctor } from "../models/doctor.model.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Department } from "../models/department.model.js";
import mongoose from "mongoose";


const getPatients = asyncHandler(async (req, res) => {
    const patients = await User.find({
        role: "patient"
    }).select("-password -refreshToken")
    if (patients.length === 0) {
        return res.status(200).json({
            success: true,
            data: [],
            message: "No Patient found"
        })
    }
    return res.status(200).json({
        success: true,
        message: "patients fetched successfully",
        data: patients
    })
})
const getPatientById = asyncHandler(async (req, res) => {
    const { patientId } = req.params
    if (!mongoose.Types.ObjectId.isValid(patientId)) {
        throw new ApiError(400, "Invalid patient ID");
    }
    const patient = await User.findOne({
        _id: patientId,
        role: "patient"
    }).select("-password -refreshToken");
    if (!patient) {
        throw new ApiError(404, "patient not found")
    }
    return res.status(200).json({
        success: true,
        message: "patient fetched successfully",
        data: patient
    })


})




export { getPatients, getPatientById }