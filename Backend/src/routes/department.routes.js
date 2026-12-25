
import { Router } from "express";

import {
    createDepartment,
    getDepartments,
    getDepartmentById,
    updateDepartment,
    deactivateDepartment,
    activateDepartment,
    getDeactivatedDepartments
} from "../controllers/department.controller.js";

import {
    verifyJWT,
    verifyRole
} from "../middleware/auth.middleware.js";

const departmentRouter = Router();



departmentRouter.get(
    "/getDepartments",
    verifyJWT,
    getDepartments
);



departmentRouter.get(
    "/getDeactivatedDepartments",
    verifyJWT,
    verifyRole("admin"),
    getDeactivatedDepartments
);



departmentRouter.post(
    "/createDepartment",
    verifyJWT,
    verifyRole("admin"),
    createDepartment
);



departmentRouter.patch(
    "/:departmentId",
    verifyJWT,
    verifyRole("admin"),
    updateDepartment
);



departmentRouter.patch(
    "/:departmentId/deactivate",
    verifyJWT,
    verifyRole("admin"),
    deactivateDepartment
);



departmentRouter.patch(
    "/:departmentId/activate",
    verifyJWT,
    verifyRole("admin"),
    activateDepartment
);




departmentRouter.get(
    "/:departmentId",
    verifyJWT,
    verifyRole("admin"),
    getDepartmentById
);


export default departmentRouter;
