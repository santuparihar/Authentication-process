import mongoose from "mongoose"

const Text = new moongose.schema({
     txt: {

          type : String,
          maxlength : 500
     }
})

export default Text;