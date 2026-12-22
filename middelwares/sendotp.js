
import crypto from "crypto";
import nodemailer from "nodemailer";
import Otp from "../mdels/otpverify.js";

async function sendotp(req, res, next) {

    console.log("send otp middelware hits");

    const { email } = req.body;

    if (!email) {
        return res.status(400).json({
            success: false,
            message: "Email is required"
        });
    }

    const otpCode = crypto.randomInt(100000, 1000000).toString();

    try {

        // Delete previous OTP
        await Otp.deleteMany({ email });

        // Store new OTP
        await Otp.create({
            email,
            otp: otpCode,
            createdAt: new Date(),
            expiresAt: new Date(Date.now() + 5 * 60 * 1000)
        });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Email Verification OTP",
            text: `Your Wheely email verification code is ${otpCode}. It expires in 5 minutes.`
        });

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully"
        });

    } catch (error) {
        next(error);
    }
}

export default sendotp;
