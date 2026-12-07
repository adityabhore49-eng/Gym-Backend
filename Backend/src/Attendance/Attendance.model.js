const mongoose = require("mongoose")

const Attendancemodel = mongoose.model("attendance",{
    member_id:{
        type:Number,
        required:true
    } ,

    check_in_time:{
        type:Date,
        
    },

     check_out_time:{
        type:Date,
        
    },

    date:{
        type:Date,
        required:true
    },

    attendance_type:{
        type:String,
        enum:['morning','evening','full day','custom'],
        required:true
    },

    method:{
        type:String,
        enum:['card_scan','barcode','manual','app'],
        required:true
    },


    check_in_device:{
        type:String
    } ,

     check_out_device:{
        type:String
    } ,

    class_id:{
        type:Number
    } ,

    duration_minutes:{
        type:Number
    },

    status :{
        type:String,
        enum:['present','absent','late','early_leave'],
        required:true
    },


    notes:{
        type:String
    },

    created_at:{
        type:String
    },

    updated_at:{
        type:String
    }


}
)

module.exports=Attendancemodel