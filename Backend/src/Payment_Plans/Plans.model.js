const mongoose = require("mongoose")

const Plansmodel = mongoose.model("plans",{
    member_id:{
        type:Number,
        required:true
    } ,

    membership_plan_id :{
        type:Number,
        required:true
    },

    total_amount:{
        type:String,
        required:true
    } ,

    installment_count:{
        type:Number,
        required:true
    },

     installment_amount:{
        type:String,
        required:true
    },

    frequency:{
        type:String,
        enum:['weekly','biweekly','monthly'],
        required:true
    },

    start_date:{
        type:Date
    },

    end_date:{
        type:Date
    },

    status :{
        type:String,
        enum:['active','completed','defaulted','cancelled']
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

module.exports=Plansmodel