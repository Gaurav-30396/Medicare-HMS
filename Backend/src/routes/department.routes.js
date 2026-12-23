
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


// GET ALL ACTIVE DEPARTMENTS — Authenticated users
departmentRouter.get(
    "/getDepartments",
    verifyJWT,
    getDepartments
);


// GET ALL DEACTIVATED DEPARTMENTS — Admin only
departmentRouter.get(
    "/getDeactivatedDepartments",
    verifyJWT,
    verifyRole("admin"),
    getDeactivatedDepartments
);


// CREATE DEPARTMENT — Admin only
departmentRouter.post(
    "/createDepartment",
    verifyJWT,
    verifyRole("admin"),
    createDepartment
);


// UPDATE DEPARTMENT — Admin only
departmentRouter.patch(
    "/:departmentId",
    verifyJWT,
    verifyRole("admin"),
    updateDepartment
);


// DEACTIVATE DEPARTMENT — Admin only
departmentRouter.patch(
    "/:departmentId/deactivate",
    verifyJWT,
    verifyRole("admin"),
    deactivateDepartment
);


// ACTIVATE DEPARTMENT — Admin only
departmentRouter.patch(
    "/:departmentId/activate",
    verifyJWT,
    verifyRole("admin"),
    activateDepartment
);


// GET DEPARTMENT BY ID — Admin only
// Keep this dynamic GET route after specific GET routes.
departmentRouter.get(
    "/:departmentId",
    verifyJWT,
    verifyRole("admin"),
    getDepartmentById
);


export default departmentRouter;
