const mongoose = require("mongoose")

const enrollmentmodel = mongoose.model("enrollment",{
    class_id:{
        type:Number,
        required:true

    } ,

    member_id:{
        type:Number,
        required:true
    },

    enrollment_date:{
        type:Date,
        required:true
    } ,

    status:{
        type:String,
        enum:['active','completed','dropped','waitlist'],
        default:"active"
    },

    waitlist_position:{
        type:Number
    } ,

    attendance_count:{
        type:Number
    },


    created_at:{
        type:String
    },


    updated_at:{
        type:String
    }
}



)

module.exports = enrollmentmodel