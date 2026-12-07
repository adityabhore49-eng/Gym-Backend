const mongoose = require("mongoose")

const Trainermodel = mongoose.model("trainers",{

    first_name:{
        type:String,
        required: true
    },

    last_name:{
        type:String ,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    phone :{
        type:String,
        required:true
    },

    specialization:{
        type:String,
        required:true
    },

    certifications:{
        type:String,
        required:true
    },

    experience_years:{
        type:Number,
        required:true
    } ,

    bio:{
        type:String,
        required:true
    },

    profile_image:{
        type:String,
        default: ""
    },

    hourly_rate:{
         type:Number,
        required:true
    },

    commission_rate:{
        type:Number,
       
    } ,

    working_hours_start:{
        type: String
    } ,

     working_hours_end:{
         type: String
    } ,

    days_available:{
        type: [String]
    }, 

    max_clients:{
        type:Number
    },

     current_clients:{
        type:Number,
         default: 0
    },

    is_active:{
        type:Boolean,
        default:true
    },

    rating:{
        type:Number,
        default: 0
    },

    total_sessions_complete:{
        type:Number,
        default: 0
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

module.exports = Trainermodel