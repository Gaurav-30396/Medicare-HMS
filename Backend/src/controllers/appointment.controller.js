
import { Appointment } from "../models/appointment.model.js";
import { Doctor } from "../models/doctor.model.js";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import mongoose from "mongoose";

// Create Appointment
const createAppointment = asyncHandler(async (req, res) => {
    const { doctorId, startTime, endTime, reason } = req.body;

    // Validate required fields
    if (!doctorId) {
        throw new ApiError(400, "Doctor ID is required");
    }

    if (!startTime) {
        throw new ApiError(400, "Start time is required");
    }

    if (!endTime) {
        throw new ApiError(400, "End time is required");
    }

    if (!reason?.trim()) {
        throw new ApiError(400, "Reason is required");
    }

    // Validate dates
    const newStart = new Date(startTime);
    const newEnd = new Date(endTime);

    if (Number.isNaN(newStart.getTime())) {
        throw new ApiError(400, "Invalid start time");
    }

    if (Number.isNaN(newEnd.getTime())) {
        throw new ApiError(400, "Invalid end time");
    }

    if (newEnd <= newStart) {
        throw new ApiError(400, "End time must be after start time");
    }

    // Validate Doctor ID
    if (!mongoose.Types.ObjectId.isValid(doctorId)) {
        throw new ApiError(400, "Invalid doctor ID");
    }

    // Check whether doctor exists and is active
    const doctor = await Doctor.findOne({
        _id: doctorId,
        isActive: true
    });

    if (!doctor) {
        throw new ApiError(404, "Doctor not found or unavailable");
    }

    // Check appointment time overlap
    const existingAppointment = await Appointment.findOne({
        doctorId: doctor._id,
        status: {
            $in: ["pending", "confirmed"]
        },
        startTime: {
            $lt: newEnd
        },
        endTime: {
            $gt: newStart
        }
    });

    if (existingAppointment) {
        throw new ApiError(
            409,
            "Doctor already has an appointment during this time"
        );
    }

    // Create appointment
    const appointment = await Appointment.create({
        patientId: req.user._id,
        doctorId: doctor._id,
        startTime: newStart,
        endTime: newEnd,
        reason: reason.trim()
    });

    return res.status(201).json({
        success: true,
        message: "Appointment booked successfully",
        data: appointment
    });
});


// Get logged-in patient's appointments
const getPatientAppointments = asyncHandler(async (req, res) => {

    const appointments = await Appointment.find({
        patientId: req.user._id
    }).populate({
        path: "doctorId",
        select: "specialization qualification",
        populate: {
            path: "userId",
            select: "name"
        }
    });

    return res.status(200).json({
        success: true,
        message: "Appointments fetched successfully",
        data: appointments
    });
});


// Confirm Appointment
const confirmAppointment = asyncHandler(async (req, res) => {

    const { appointmentId } = req.params;

    // Validate appointment ID
    if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
        throw new ApiError(400, "Invalid appointment ID");
    }

    // Find appointment
    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
        throw new ApiError(404, "Appointment not found");
    }

    // Find logged-in doctor's profile
    const doctor = await Doctor.findOne({
        userId: req.user._id,
        isActive: true
    });

    if (!doctor) {
        throw new ApiError(404, "Doctor profile not found");
    }

    // Check appointment ownership
    if (!appointment.doctorId.equals(doctor._id)) {
        throw new ApiError(403, "You cannot confirm this appointment");
    }

    // Only pending appointments can be confirmed
    if (appointment.status !== "pending") {
        throw new ApiError(
            400,
            "Only pending appointments can be confirmed"
        );
    }

    appointment.status = "confirmed";
    await appointment.save();

    return res.status(200).json({
        success: true,
        message: "Appointment confirmed successfully",
        data: appointment
    });
});


// Reject Appointment
const rejectAppointment = asyncHandler(async (req, res) => {

    const { appointmentId } = req.params;

    // Validate appointment ID
    if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
        throw new ApiError(400, "Invalid appointment ID");
    }

    // Find appointment
    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
        throw new ApiError(404, "Appointment not found");
    }

    // Find logged-in doctor's profile
    const doctor = await Doctor.findOne({
        userId: req.user._id,
        isActive: true
    });

    if (!doctor) {
        throw new ApiError(404, "Doctor profile not found");
    }

    // Check appointment ownership
    if (!appointment.doctorId.equals(doctor._id)) {
        throw new ApiError(403, "You cannot reject this appointment");
    }

    // Only pending appointments can be rejected
    if (appointment.status !== "pending") {
        throw new ApiError(
            400,
            "Only pending appointments can be rejected"
        );
    }

    appointment.status = "rejected";
    await appointment.save();

    return res.status(200).json({
        success: true,
        message: "Appointment rejected successfully",
        data: appointment
    });
});


const cancelAppointment = asyncHandler(async (req, res) => {
    const { appointmentId } = req.params;

    // Validate appointment ID
    if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
        throw new ApiError(400, "Invalid appointment ID");
    }

    // Find appointment
    const appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
        throw new ApiError(404, "Appointment not found");
    }

    // Verify appointment ownership
    if (!appointment.patientId.equals(req.user._id)) {
        throw new ApiError(403, "You cannot cancel this appointment");
    }

    // Only pending or confirmed appointments can be cancelled
    if (
        appointment.status !== "pending" &&
        appointment.status !== "confirmed"
    ) {
        throw new ApiError(
            400,
            "Only pending or confirmed appointments can be cancelled"
        );
    }

    // Update appointment status
    appointment.status = "cancelled";
    await appointment.save();

    return res.status(200).json({
        success: true,
        message: "Appointment cancelled successfully",
        data: appointment
    });
});
const getDoctorAppointments = asyncHandler(async (req, res) => {
    const doctor = await Doctor.findOne(
        {
            userId: req.user._id,
            isActive: true
        })
    if (!doctor) {
        throw new ApiError(404, "Doctor profile not found");
    }
    const appointments = await Appointment.find({
        doctorId: doctor._id
    })

        .populate("patientId", "name email")
        .sort({ startTime: 1 });
    if (appointments.length === 0) {
        return res.status(200).json({
            success: true,
            message: "You don't have any appointments",
            data: []
        });
    }
    return res.status(200).json({
        success: true,
        message: "Doctor appointments fetched successfully",
        data: appointments
    });



});
const getAppointmentDetails = asyncHandler(async (req, res) => {
    const { appointmentId } = req.params
    if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
        throw new ApiError(400, "Invalid appointment ID");
    }
    const appointment = await Appointment.findById(appointmentId)
        .populate("patientId", "name email");
    if (!appointment) {
        throw new ApiError(404, "appointment not found")
    }
    const doctor = await Doctor.findOne({
        userId: req.user._id,
        isActive: true
    });

    if (!doctor) {
        throw new ApiError(404, "Doctor profile not found");
    }
    if (!appointment.doctorId.equals(doctor._id)) {
        throw new ApiError(403, "You cannot access this appointment");
    }
    return res.status(200).json({
        success: true,
        message: "Appointment details fetched successfully",
        data: appointment
    });

})

const completeAppointment = asyncHandler(async(req,res)=> {
    const {appointmentId} = req.params
    if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
        throw new ApiError(400, "Invalid appointment ID");
    }
    const appointment = await Appointment.findById(appointmentId)
    if(!appointment){
        throw new ApiError(404, "Appointment not found")
    }
    const doctor = await Doctor.findOne({
    userId: req.user._id,
    isActive: true
});
if(!doctor){
    throw new ApiError(404, "doctor not found")
}
if(!appointment.doctorId.equals(doctor._id)){
    throw new ApiError(403, "you are forbidden to do so")
}
if(appointment.status!== "confirmed"){
    throw new ApiError(400, "Only confirmed appointments can be completed")
}
const currTime = new Date()
if (appointment.endTime > currTime) {
    throw new ApiError(400, "Appointment time has not ended yet");
}
appointment.status = "completed";
await appointment.save();

return res.status(200).json({
    success: true,
    message: "Appointment marked as completed",
    data: appointment
});
    

})

const getAllAppointments = asyncHandler(async (req, res) => {
    const appointments = await Appointment.find()
        .populate("patientId", "name email")
        .populate({
            path: "doctorId",
            select: "specialization qualification experience",
            populate: {
                path: "userId",
                select: "name email"
            }
        })
        .sort({ startTime: 1 });

    return res.status(200).json({
        success: true,
        message: "All appointments fetched successfully",
        data: appointments
    });
});


// Export controllers
export {
    createAppointment,
    getAllAppointments,
    getPatientAppointments,
    confirmAppointment,
    rejectAppointment,
    cancelAppointment,
    getDoctorAppointments,
    getAppointmentDetails,
    completeAppointment
};
