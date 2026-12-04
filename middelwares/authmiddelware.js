
import jwt from "jsonwebtoken";
import config from "../config/config.js";

async function authMiddleware(req, res, next) {
    try {
        const token = req.cookies?.refreshtoken;

        console.log(token);

        if (!token) {
            return res.status(401).json({
                message: "Refresh token not found"
            });
        }

        const decoded = jwt.verify(
            token,
            config.refresh_secret_token
        );

        req.user = decoded;

        next();

    } catch (error) {

        console.error("Auth middleware error:", error.message);

        return res.status(401).json({
            message: "Invalid or expired refresh token"
        });
    }
}

async function guestonly(req , res , next){
 
      const token = req.cookies?.refreshtoken;

      if(!token) return next();

      try {
         
            jwt.verify(token , config.refresh_secret_token);

            return res.status(200).json({
                message : "user logged in successfully"
            })
      } 

      catch (error) {
          return next()
      }
}

export { 
    authMiddleware ,
     guestonly 
    
};