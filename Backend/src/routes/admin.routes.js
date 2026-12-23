import { Router } from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { verifyRole } from "../middleware/auth.middleware.js";
import { getPatients, getPatientById } from "../controllers/admin.controller.js";


const adminRouter = Router();

adminRouter.get("/getPatients", verifyJWT, verifyRole("admin"), getPatients)

adminRouter.get(
    "/patients/:patientId",
    verifyJWT,
    verifyRole("admin"),
    getPatientById
);



export default adminRouter