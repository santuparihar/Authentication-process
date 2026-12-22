import jwt from "jsonwebtoken"
import roles from "../config/roles.json" with { type: "json" };
import user from "../mdels/user.model.js";


async function authorization(req, res, next) {

    console.log("authorization middelware hit");

    const loggedinuser = req.user._id.toString();

      console.log(loggedinuser);

    const targetuser = req.params.id;

    if (req.user.roles === "admin") {
        return next();
    }

    if (
        req.user.roles === "employee" &&
        loggedinuser === targetuser
    ) {
        return next();
    }

    return res.status(403).json({
        success: false,
        message: "You are unauthorized"
    });
}

export default authorization;
