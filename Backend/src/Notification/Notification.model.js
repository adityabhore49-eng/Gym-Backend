const mongoose = require("mongoose");

const Notificationmodel = mongoose.model("notification",{
    notification_id: {
        type: Number,
        required: true,
        unique: true
    },

    recipient_type: {
        type: String,
        enum: ["member", "trainer", "admin", "all"],
        required: true
    },

    recipient_id: {
        type: Number,
        
    },

    type: {
        type: String,
        enum: ["membership","payment","class","reminder","promotion","system","attendance"],
        required: true
    },

    title: {
        type: String,
        required: true,
        
    },

    message: {
        type: String,
        required: true
    },

    link: {
        type: String,
        default: ""
    },

    is_read: {
        type: Boolean,
        default: false
    },

    is_sent_email: {
        type: Boolean,
        default: false
    },

    is_sent_sms: {
        type: Boolean,
        default: false
    },

    sent_at: {
        type: Date,
        default: Date.now
    },

    created_at: {
        type: Date,
        default: Date.now
    }
});



module.exports = Notificationmodel;