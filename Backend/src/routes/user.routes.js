import { Router } from "express";
import { registerUser, loginUser, refreshAccessToken, logoutUser, getProfile, getPatients } from "../controllers/user.controller.js";
import { verifyJWT, verifyRole } from "../middleware/auth.middleware.js";


const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/refresh-token", refreshAccessToken);
userRouter.post("/logout", verifyJWT, logoutUser);
userRouter.get("/getProfile", verifyJWT, getProfile)
userRouter.get("/getPatients", verifyJWT, verifyRole("admin"), getPatients )

export default userRouter;