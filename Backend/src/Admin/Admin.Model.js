const mongoose = require("mongoose")

const Adminmodel = mongoose.model("tbl_admin", {
   username: {
      type: String
   },

   email: {
      type: String
   },

   password_hash: {
      type: String
   },

   full_name: {
      type: String
   },

   role: {
      type: String,
      enum: ['super_admin', 'gym_manager', 'receptionist', 'trainer_manager', 'accountant'],
      default: "super_admin"
   },

   profile_image: {
      type: String
   },

   phone: {
      type: String
   },

   last_login: {
      type: Date
   },

   is_active: {
      type: Boolean
   },

   two_factor_enabled: {
      type: Boolean,
      default: true
   },

   last_ip: {
      type: String
   },


     created_at:{
      type:String
     },

     updated_at:{
      type:String
     }


})

module.exports = Adminmodel