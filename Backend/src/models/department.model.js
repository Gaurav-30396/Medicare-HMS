import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    isActive:{
        type: Boolean,
        default: true
    }
    // Your fields here
});

export const Department = mongoose.model("Department", departmentSchema);