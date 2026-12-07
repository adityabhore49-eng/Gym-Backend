const mongoose = require("mongoose");

const Paymentmodel = mongoose.model("payment", {

    member_id: {
        type: Number,
        required: true
    },

    invoice_number: {
        type: String,
        required: true,
        
    },

    payment_date: {
        type: Date,
        required: true
    },

    amount: {
        type: String,
        required: true
    },

    payment_method: {
        type: String,
        enum: ["cash","credit_card","debit_card","bank_transfer","upi","online","cheque"],
        required: true
    },

    payment_status: {
        type: String,
        enum: ["pending","completed","failed","refunded","partially_paid"],
        default: "pending"
    },

    transaction_id: {
        type: String
    },

    membership_plan_id: {
        type: Number,
        required: true
    },

    billing_cycle: {
        type: String,
        enum: ["monthly","quarterly","half_yearly","yearly","one_time"],
        required: true
    },

    payment_for: {
        type: String,
        required: true
    },

    due_date: {
        type: Date,
        required: true
    },

    paid_through_date: {
        type: Date
    },

    discount_applied: {
        type: Number,
        default: 0
    },

    late_fee: {
        type: Number,
        default: 0
    },

    tax_amount: {
        type: String,
        default: 0
    },

    receipt_url: {
        type: String
    },


    notes:{
        type:String
    },

    created_at:{
        type:String,
        default: Date.now
    },

    updated_at:{
        type:String,
        default: Date.now
    }

});

module.exports = Paymentmodel;