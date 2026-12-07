const mongoose = require ("mongoose")

const Classesmodel = mongoose.model ("classes",{


    trainer_id:{
        type:String,
        required:true
    },

    class_name:{
        type:String,
        required:true
    } ,

    class_code:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    class_type:{
        type:String,
        enum:['yoga','cardio','strength','pilates','zumba','spin','hiit','other'],
        default:"yoga"
    },

    difficulty_level:{
        type:String,
        enum:['beginner','intermediate','advanced','all_levels'],
        default:"beginner"
    },

    location :{
        type:String
    },

    day_of_week :{
        type:String,
        enum :['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
        default:"Monday"
    },

    start_time:{
        type:String
    },

     end_time:{
        type:String
    },

    duration_minutes:{
        type:Number,
        required:true
    } ,

    max_capacity:{
        type:Number
    },

    is_recurring:{
        type:Boolean
    },

    is_active:{
        type:Boolean
    },

    equipment_needed:{
        type:String,
        required:true
    } ,

    age_restriction:{
        type:Number,
        required:true
    },

    additional_notes:{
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



})


module.exports = Classesmodel