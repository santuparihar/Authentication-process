import mongoose from "mongoose"
import bcrypt from "bcrypt"
import { config } from "dotenv"

const OTP = new mongoose.Schema({
      
       email : String,
       otp : Number,

       createdAt : {
          type : Date,
          expiresAt : '5m',
       }
});

// OTP.pre('save' , async function(){
//    return this.otp = await bcrypt.hash(otp , 10);
// })

const OTPverify = mongoose.model('OTPverify' , OTP);

export default OTPverify;