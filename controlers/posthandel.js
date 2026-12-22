
import express from "express";
import user from "../mdels/user.model.js";

async function profilephoto(req, res) {

    console.log("profilphoto logic hits");

    const userID = req.user.id;

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "Please attach the file"
        });
    }

    const photo = req.file.filename;

    try {

        const update = await user.findByIdAndUpdate(
            userID,
            { photo: photo },
            { new: true, runValidators: true }
        );

        if (!update) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile photo updated successfully",
            photo: update.photo
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

async function updateinfo(req ,res){
     
       const{name , email} = req.body;
        
       const User = findOne({email});

       if(!User){

           return res.status(400).json({
              mesaage : "Please check your email"
           });
       }

    try {

          const update = User.findByIdAndUpdate({
            name: name
          });

          

          if(!update){

              return res.status(400).json({

                  message : "Error during updating the profile"
              });
          }

           return res.status(200).json({
              status : true,
              message : "profile updatesd successfully"
           });

        
    } catch (error) {
        
          return res.status(500).json({
            message : "internal server error"
          });
    }

}

export{
    profilephoto,
    updateinfo
};
