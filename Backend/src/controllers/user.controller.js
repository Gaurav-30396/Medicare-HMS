
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
    generateAccessToken,
    generateRefreshToken
} from "../utils/generateToken.js";
import jwt from "jsonwebtoken";
import { Doctor } from "../models/doctor.model.js";
import mongoose from "mongoose";

const registerUser = asyncHandler(async (req, res) => {

    const { name, email, password } = req.body;

    // Validation
    if (!name?.trim()) {
        throw new ApiError(400, "Name is required");
    }

    if (!email?.trim()) {
        throw new ApiError(400, "Email is required");
    }

    if (!password) {
        throw new ApiError(400, "Password is required");
    }

    // Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // Check existing user
    const existedUser = await User.findOne({
        email: normalizedEmail
    });

    if (existedUser) {
        throw new ApiError(409, "User already exists");
    }

    // Create user
    const user = await User.create({
        name,
        email: normalizedEmail,
        password,
        role: "patient"
    });

    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Save refresh token
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    // Cookie options
    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    };

    // Fetch safe user details
    const createdUser = await User.findById(user._id)
        .select("-password -refreshToken");

    // Send response
    return res.status(201)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json({
            success: true,
            message: "User registered successfully",
            data: createdUser
        });
});
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    if (!email?.trim()) {
        throw new ApiError(400, "Email is required");
    }

    if (!password) {
        throw new ApiError(400, "Password is required");
    }
    const normalizedEmail = email.trim().toLowerCase();

    const user = await User.findOne({
        email: normalizedEmail
    });
    if (!user) {
        throw new ApiError(401, "invalid email or papssword")
    }
    const isPasswordValid = await user.isPasswordCorrect(password)
    if (!isPasswordValid) {
        throw new ApiError(401, "invalid email or  password")
    }
    if (!user.isActive) {
        
    throw new ApiError(403, "Your account has been deactivated");
}
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    user.refreshToken = refreshToken;

    await user.save({
        validateBeforeSave: false
    });
    const loggedInUser = await User.findById(user._id)
        .select("-password -refreshToken");
    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    };
    return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json({
            success: true,
            data: loggedInUser,
            message: "User logged in successfully"
        });
})


const refreshAccessToken = asyncHandler(async (req, res) => {

    // 1. Get incoming refresh token
    const incomingRefreshToken = req.cookies?.refreshToken
    // 2. Verify refresh token
    if (!incomingRefreshToken) {
        throw new ApiError(401, "Refresh token is required");
    }
    const decodedToken = jwt.verify(
        incomingRefreshToken,
        process.env.REFRESH_TOKEN_SECRET
    );
    // 3. Find user
    const user = await User.findById(decodedToken._id);

    if (!user) {
        throw new ApiError(401, "Invalid refresh token");
    }

    // 4. Compare refresh tokens
    if (incomingRefreshToken !== user.refreshToken) {
        throw new ApiError(401, "Invalid refresh token");
    }
    // 5. Generate new tokens

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // 6. Save new refresh token

    user.refreshToken = refreshToken;
    await user.save({
        validateBeforeSave: false
    });

    // 7. Send response
    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    };

    return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json({
            success: true,
            message: "Access token refreshed successfully"
        });

});

const logoutUser = asyncHandler(async (req, res) => {

    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: null
            }
        },
        {
            new: true
        }
    );

    const options = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    };

    return res.status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json({
            success: true,
            message: "User logged out successfully"
        });
});

const getProfile = asyncHandler(async (req, res) => {
    const user = req.user;

    if (!user) {
        throw new ApiError(401, "User not found");
    }

    const { _id, name, email } = user;

    return res.status(200).json({
        success: true,
        message: "Profile fetched successfully",
        data: { _id, name, email }
    });
});

const getPatients = asyncHandler(async(req,res)=>{
    const patients = await User.find({
        role: "patient",
        isActive: true
    }).select("-password -refreshToken")
    if(patients.length === 0){
        return res.status(200).json({
            success: true,
            data: [],
            message: "No Patient found"
        })
    }
    res.status(200).json({
        success: true,
        message: "patients fetched successfully",
        data: patients
    })
})



export {
    registerUser,
    loginUser,
    refreshAccessToken,
    logoutUser,
    getProfile,
    getPatients
    
};
