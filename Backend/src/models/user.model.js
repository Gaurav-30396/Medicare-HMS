import mongoose  from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password:{
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["admin", "doctor", "patient"], // iske alawa aur koi choice nhi...
        default: "patient"
    },
    refreshToken: {
    type: String,
    default: null
},

    isActive: {
    type: Boolean,
    default: true
}

});
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(this.password, 10); // 10 cost salting,
    //  salting means adding extra string to the password and then hashing it... 
    // it is different for different users
});
// password comparision for login
userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
};
export const User = mongoose.model("User", userSchema);