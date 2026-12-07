const mongoose = require("mongoose");

const Settingsmodel = mongoose.model("setting", {
    
    setting_key: {
        type: String,
        required: true,
        
    },

    setting_value: {
        type: String, 
        required: true
    },

    setting_group: {
        type: String,
        required: true,
       
    },

    data_type: {
        type: String,
        enum: ["string", "integer", "boolean", "json", "array"],
        required: true,
        default: "string"
    },

    description: {
        type: String,
        
    },

    is_editable: {
        type: Boolean,
        default:true
        
    },

    created_at:{
        type:String,
        default:Date.now
    },
    
    updated_at:{
        type:String,
        default:Date.now
    }


});

module.exports = Settingsmodel;