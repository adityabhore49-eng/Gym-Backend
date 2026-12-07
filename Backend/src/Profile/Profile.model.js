const mongoose = require("mongoose")

const Profilemodel = mongoose.model("profile",{
    gym_name:{
        type:String,
        required:true
    },

    owner_name:{
        type:String,
        required:true
    },

    email :{
        type:String,
        required:true
    },

    phone:{
        type:String,
        required:true
    },

    alternate_phone:{
        type:String,
        required:true
    },


    address_line1:{
        type:String,
        required:true
    },


    address_line2 :{
        type:String,
        required:true
    },


    city:{
        type:String,
        required:true
    },


    state:{
        type:String,
        required:true
    },

     state:{
        type:String,
        required:true
    },

    postal_code:{
        type:String,
        required:true
    },

     country :{
        type:String,
        required:true
    },

    latitude :{
        type:String,
       
    },

    longitude  :{
        type:String,
       
    },

    logo_url:{
        type:String,
        required:true
    } ,

    banner_url :{
        type:String,
        required:true
    } ,


    gst_number :{
        type:String,
        required:true
    } ,


    pan_number :{
        type:String,
        required:true
    } ,


    bank_name  :{
        type:String,
        required:true
    } ,


    account_number  :{
        type:String,
        required:true
    } ,

    ifsc_code:{
        type:String
    },

    opening_time :{
        type:String
    },

   closing_time:{
        type:String
    },

   working_days:{
        type:[String]
    },

   holidays:{
        type:[String]
    },


   about_us:{
        type:String
    },


    created_at:{
        type:String,
        default:Date.now
    },
    
    updated_at:{
        type:String,
        default:Date.now
    }


}


)

module.exports=Profilemodel