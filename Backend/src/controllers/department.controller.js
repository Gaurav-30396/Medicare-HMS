
import mongoose from "mongoose";

import { Department } from "../models/department.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";


// CREATE DEPARTMENT
const createDepartment = asyncHandler(async (req, res) => {

    const { name, description } = req.body;

    if (!name?.trim()) {
        throw new ApiError(400, "Name is required");
    }

    if (!description?.trim()) {
        throw new ApiError(400, "Description is required");
    }

    const normalizedName = name.trim().toLowerCase();

    const existedDepartment = await Department.findOne({
        name: normalizedName
    });

    if (existedDepartment) {
        throw new ApiError(409, "Department already exists");
    }

    const department = await Department.create({
        name: normalizedName,
        description: description.trim()
    });

    return res.status(201).json({
        success: true,
        message: "Department created successfully",
        data: department
    });

});


// GET ACTIVE DEPARTMENTS
const getDepartments = asyncHandler(async (req, res) => {

    const departments = await Department.find({
        isActive: true
    });

    return res.status(200).json({
        success: true,
        message: departments.length === 0
            ? "No active departments found"
            : "Departments fetched successfully",
        data: departments
    });

});


// GET DEPARTMENT BY ID
const getDepartmentById = asyncHandler(async (req, res) => {

    const { departmentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(departmentId)) {
        throw new ApiError(400, "Invalid department ID");
    }

    const department = await Department.findOne({
        _id: departmentId,
        isActive: true
    });

    if (!department) {
        throw new ApiError(404, "Department not found");
    }

    return res.status(200).json({
        success: true,
        message: "Department fetched successfully",
        data: department
    });

});


// UPDATE DEPARTMENT
const updateDepartment = asyncHandler(async (req, res) => {

    const { departmentId } = req.params;
    const { name, description } = req.body;

    if (!mongoose.Types.ObjectId.isValid(departmentId)) {
        throw new ApiError(400, "Invalid department ID");
    }

    if (!name?.trim() && !description?.trim()) {
        throw new ApiError(
            400,
            "At least one field (name or description) is required"
        );
    }

    const updateData = {};

    if (name?.trim()) {
        updateData.name = name.trim().toLowerCase();
    }

    if (description?.trim()) {
        updateData.description = description.trim();
    }

    const updatedDepartment = await Department.findOneAndUpdate(
        {
            _id: departmentId,
            isActive: true
        },
        updateData,
        {
            new: true,
            runValidators: true
        }
    );

    if (!updatedDepartment) {
        throw new ApiError(404, "Department not found or inactive");
    }

    return res.status(200).json({
        success: true,
        message: "Department updated successfully",
        data: updatedDepartment
    });

});


// DEACTIVATE DEPARTMENT
const deactivateDepartment = asyncHandler(async (req, res) => {

    const { departmentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(departmentId)) {
        throw new ApiError(400, "Invalid department ID");
    }

    const department = await Department.findById(departmentId);

    if (!department) {
        throw new ApiError(404, "Department not found");
    }

    if (!department.isActive) {
        throw new ApiError(400, "Department is already inactive");
    }

    department.isActive = false;

    await department.save();

    return res.status(200).json({
        success: true,
        message: "Department deactivated successfully",
        data: department
    });

});


// GET DEACTIVATED DEPARTMENTS
const getDeactivatedDepartments = asyncHandler(async (req, res) => {

    const departments = await Department.find({
        isActive: false
    });

    return res.status(200).json({
        success: true,
        message: departments.length === 0
            ? "No deactivated departments found"
            : "Deactivated departments fetched successfully",
        data: departments
    });

});


// ACTIVATE DEPARTMENT
const activateDepartment = asyncHandler(async (req, res) => {

    const { departmentId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(departmentId)) {
        throw new ApiError(400, "Invalid department ID");
    }

    const department = await Department.findById(departmentId);

    if (!department) {
        throw new ApiError(404, "Department not found");
    }

    if (department.isActive) {
        throw new ApiError(400, "Department is already active");
    }

    department.isActive = true;

    await department.save();

    return res.status(200).json({
        success: true,
        message: "Department activated successfully",
        data: department
    });

});


export {
    createDepartment,
    getDepartments,
    getDepartmentById,
    updateDepartment,
    deactivateDepartment,
    getDeactivatedDepartments,
    activateDepartment
};
