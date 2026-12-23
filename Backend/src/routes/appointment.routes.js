import { Router } from "express";

import {
    createAppointment,
    getPatientAppointments,
    confirmAppointment,
    rejectAppointment,
    cancelAppointment,
    getDoctorAppointments,
    getAppointmentDetails,
    completeAppointment,
    getAllAppointments
} from "../controllers/appointment.controller.js";

import {
    verifyJWT,
    verifyRole
} from "../middleware/auth.middleware.js";


const appointmentRouter = Router()
appointmentRouter.post("/book", verifyJWT, verifyRole("patient"), createAppointment )
appointmentRouter.get("/my-appointments", verifyJWT, verifyRole("patient"), getPatientAppointments)
appointmentRouter.patch(
    "/:appointmentId/confirm",
    verifyJWT,
    verifyRole("doctor"),
    confirmAppointment
);
appointmentRouter.patch("/:appointmentId/reject", verifyJWT, verifyRole("doctor"), rejectAppointment)
appointmentRouter.patch(
    "/:appointmentId/cancel",
    verifyJWT,
    verifyRole("patient"),
    cancelAppointment
);
appointmentRouter.get(
    "/doctor/my-appointments",
    verifyJWT,
    verifyRole("doctor"),
    getDoctorAppointments
);

appointmentRouter.get(
    "/:appointmentId",
    verifyJWT,
    verifyRole("doctor"),
    getAppointmentDetails
);

appointmentRouter.patch(
    "/:appointmentId/complete",
    verifyJWT,
    verifyRole("doctor"),
    completeAppointment
)
appointmentRouter.get(
    "/admin/all",
    verifyJWT,
    verifyRole("admin"),
    getAllAppointments
);


export default appointmentRouter;