import express from "express"
import user from "../mdels/user.model.js"
import Otp from "../mdels/otpverify.js"
import jwt from "jsonwebtoken"
import crypto from "crypto"

import bcrypt from "bcrypt"
import config  from "../config/config.js";
import nodemailer from "nodemailer";
import { services } from "nodemailer/lib/well-known/services.js";
import auth from "../routes/auth.routes.js";
import { token } from "morgan";
import strict from "assert/strict";
import OTPverify from "../mdels/otpverify.js";
import refreshTOKEN from "../mdels/refreshtoken.js";

async function signup(req, res) {
    console.log("signup route hits");

    try {
        const { username, name, email, password } = req.body || {};

        console.time("Signup total");

        // 1. Check whether user already exists
        console.time("Find user");

        const isAlready = await user.findOne({
            $or: [
                { username },
                { email }
            ]
        });

        console.timeEnd("Find user");

        if (isAlready) {
            console.timeEnd("Signup total");

            return res.status(409).json({
                message: "Username or email already exists"
            });
        }

        // 2. Create user
        console.time("Create user");

        const User = await user.create({
            username,
            name,
            email,
            password
        });

        console.timeEnd("Create user");

        // 3. Generate refresh token
        console.time("Save refresh token");

        const refreshToken = jwt.sign(
            { id: User._id },
            config.refresh_secret_token,
            { expiresIn: "3d" }
        );

        // 4. Hash refresh token
        const tokenhash = crypto
            .createHash("sha256")
            .update(refreshToken)
            .digest("hex");

        // 5. Set expiration date (3 days)
        const expiresAt = new Date(
            Date.now() + 3 * 24 * 60 * 60 * 1000
        );

        // 6. Save refresh token in MongoDB
        await refreshtoken.create({
            UserId: User._id,
            tokenhash: tokenhash,
            expiresAt: expiresAt
        });

        console.timeEnd("Save refresh token");

        console.timeEnd("Signup total");

        // sending token in the cookies

        res.cookie("refreshToken", refreshToken, {
          httpOnly: true,
        secure: false,
        sameSite: "strict",
         maxAge: 3 * 24 * 60 * 60 * 1000
       });

        console.log(refreshToken);

        // 7. Send response
        return res.status(201).json({
            message: `User with ${email} successfully registered`
        });

    } catch (error) {
        console.error("Signup error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


async function getlogin(req, res) {
    console.log("getlogin logic hits");

    const token = req.cookies?.refreshToken;

    if (!token) {
        return res.status(401).json({
            message: "Token is missing. Please re-login."
        });
    }

    try {
        const decode = jwt.verify(
            token,
            config.refresh_secret_token
        );

        return res.status(200).json({
            message: "User successfully logged in",
            user: decode
        });

    } catch (error) {
        console.log("JWT Error:", error.name, error.message);

        return res.status(401).json({
            message: "Invalid or expired refresh token"
        });
    }
}


async function login(req, res) {

      console.log("login route hits");

      const { username, email, password } = req.body;

        console.log(username);

    try {
        

        const User = await user.findOne({
            $or: [
                ...(username ? [{ username }] : []),
                ...(email ? [{ email }] : [])
            ]
        });

          console.log(username);

        if (!User) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(password, User.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const accessToken = jwt.sign(
            { userId: User._id },
            config.access_secret_token,
            { expiresIn: "15m" }
        );

        const refreshToken = jwt.sign(
            { userId: User._id },
            config.refresh_secret_token,
            { expiresIn: "3d" }
        );

       const hashedtoken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

      console.log("all done to the hashed");
        
        await refreshTOKEN.create({
            UserId: User._id,
            tokenhash: hashedtoken,
            expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
        });

        console.log("all done on refreshtok");


        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 3 * 24 * 60 * 60 * 1000
        });

        console.log("all done");

        return res.status(200).json({
            message: "User successfully logged in"
        },
        accessToken);

    } catch (error) {
       console.error("error" , error);
       console.log("error 500");
    }
}

async function rotatetoken(req, res) {
    try {
        const user = req.user;

        const accesstoken = jwt.sign(
            {
                userId: user.userId
            },
            config.access_token_secret,
            {
                expiresIn: "15m"
            }
        );

        return res.status(200).json({
            message: "Token refreshed successfully",
            accesstoken
            });

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


async function getotp(req, res) {
    const { email } = req.body;

    console.log("getotp route hits");

    if (!email) {
        return res.status(400).json({
            message: "Please enter email"
        });
    }

    const otpCode = crypto.randomInt(100000, 1000000).toString();

    try {
        // Delete previous OTPs for this email
        await Otp.deleteMany({ email });

        // Save new OTP
        await Otp.create({
            email: email,
            otp: otpCode,
            createdAt: new Date,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000)
        });

        // Configure Gmail transporter
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Send email
      const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Email Verification OTP",
            text: `Hey we're from 
            Wheely Your email verfication OTP is ${otpCode}. It expires in 5 minutes.`
        });


          console.log("Message ID:", info.messageId);
          console.log("Accepted:", info.accepted);
          console.log("Rejected:", info.rejected);
          console.log("Response:", info.response);

        return res.status(200).json({
            message: "OTP sent successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


async function verifyotp(req, res) {
      try {

          const {email , otp}  = req.body;

          if(!email || !otp){
              
              return res.status(401).json({
                 message : "please enter values in both fileds"
              });
          }

          const user = await OTPverify.findOne({email});

          if(!user){

            return res.status(401).json({
                message : "Please fill the email form"
            });
          }

          const userotp = user.otp;

          if(user.expiresAt < Date.now){

            await user.deleteOne();
              return res.status(401).json({

                  message : "please regenrate the OTP"
              });
          }

          const comaprision = await bcrypt.compare(otp.toString() , userotp);

          if(!comaprision){

              return res.status(401).json({
                 
                  message : "Incorrect OTP"
              });
          }


          await user.deleteOne();

          return res.status(200).json({
             message : "email verification successfull"
          })
        
      } 
      
      catch (error) {
        
           return res.status(500).json({
              message : "Internal Server error"
           });
      }
}



async function logout(req, res) {
    try {
        const user = req.user;

        await refreshToken.deleteMany({
            userId: user._id
        });

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({
            message: "Logged out successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}




export {
    signup,
    getlogin,
    login,
    rotatetoken,
    getotp,
    verifyotp,
    logout
};