const mongoose = require("mongoose")

const Membershipmodel = mongoose.model("membership",{

    plan_name:{
        type:String,
        required:true 
    },

    plan_code:{
        type:String,
        required:true
    },

    description :{
        type:String,
        required:true
    },

    duration_months:{
        type:Number,
        required:true
    },
    
    duration_days:{
        type:Number,
        required:true
    },

    price :{
        type:Number,
        required:true
    },

    discount_price:{
        type:Number
    },

    joining_fee:{
        type:Number,
        required:true
    },

    features:{
        type:Object,
        required:true
    },

    is_active:{
        type:Boolean,
        required:true
    },

    is_popular:{
        type:Boolean
    },

    trial_days:{
        type:Number,
        required:true
    },

    max_classes_per_month:{
        type:Number,
        required:true
    },


    includes_personal_trainers:{
        type:Boolean,
        
    },

    locker_access:{
        type:Boolean
    },

    parking_access:{
        type:Boolean
    },

    guest_passes:{
        type:Number,
        required:true
    },

    created_at:{
        type:String
    },

    updated_at:{
        type:String
    }

});


module.exports = Membershipmodel