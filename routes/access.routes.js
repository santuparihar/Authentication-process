import express from "express"
import authorization from "../middelwares/authorization.js"
import {authMiddleware , guestonly} from "../middelwares/authmiddelware.js"
import upload from "../middelwares/uploadfile.js"
import {updateinfo , profilephoto} from "../controlers/posthandel.js"
import sendotp from "../middelwares/sendotp.js"



const access = express.Router();

access.post('/user', authorization , upload.single("upload-photo") , profilephoto );
access.patch('/user-txt' , authorization , sendotp , updateinfo);

export default access;