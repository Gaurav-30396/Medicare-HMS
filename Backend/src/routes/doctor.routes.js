import { Router } from "express";
import { createDoctor, deactivateDoctor, getDoctors } from "../controllers/doctor.controller.js";
import { verifyJWT, verifyRole } from "../middleware/auth.middleware.js";

const doctorRouter = Router();
doctorRouter.post("/create-doctor", verifyJWT, verifyRole("admin"), createDoctor)
doctorRouter.patch(
    "/:doctorId/deactivate",
    verifyJWT,
    verifyRole("admin"),
    deactivateDoctor
);
doctorRouter.get("/getDoctors", verifyJWT, verifyRole("admin", "doctor", "patient"), getDoctors)
export default doctorRouter;