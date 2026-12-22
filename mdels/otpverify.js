
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const OTP = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },

    otp: {
        type: String,
        required: true
    },

    createdAt: {
        type: Date,
        default: Date.now
    },

    expiresAt: {
        type: Date,
        required: true
    },

    role:{
        type: String,
        default:"employee"
    }
});

OTP.pre('save', async function () {
    this.otp = await bcrypt.hash(this.otp, 10);
});

const OTPverify = mongoose.model('OTPverify', OTP);

export default OTPverify;
