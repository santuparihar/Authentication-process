import express from "express"
import {signup , getlogin , login , logout , rotatetoken ,getotp , verifyotp } from "../controlers/userhandel.js"
import {authMiddleware , guestonly } from "../middelwares/authmiddelware.js";
import authorization from "../middelwares/authorization.js"
import sendotp from "../middelwares/sendotp.js"


const auth = express.Router();

// for rendering the signup page for registering the user
 auth.get('/signup' , signup)

 // for submiting the user's data inside the database using api endpint

 auth.post('/signup' , signup);

 // for rendering the login page for the user

 auth.get("/login" , authMiddleware , getlogin);

 // for makeing user login 

 auth.post("/login" , login);

 // for rendering the getme function 

//  auth.get("/getme" , authMiddleware , getme);

 
//for genrating otp

auth.post('/genrate-otp' , authMiddleware , getotp);
 // for verfiying otp

 auth.post('/verify-otp' , authMiddleware , sendotp ,  verifyotp);

// for refreshing access token
auth.post('/refresh-token' , rotatetoken);

// for logging out

auth.post('/log-out' , authMiddleware , logout);




export default auth;