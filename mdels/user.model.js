import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        name: {
            type: String,
            minlength: [2, "Enter a valid name"],
            maxlength: [25, "Name is too large"],
            required: true,
            trim: true
        },

        email: {
            type: String,
            minlength: [5, "Enter a valid email"],
            maxlength: [30, "Email is too long"],
            required: true,
            unique: true,
            trim: true
        },

        password: {
            type: String,
            minlength: [6, "Password should be at least 6 characters"],
            required: true
        }
    },
    { timestamps: true }
);

// Hash password before saving
UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

const user = mongoose.model("user", UserSchema);

export default user;