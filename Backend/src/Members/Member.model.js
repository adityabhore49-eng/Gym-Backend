const mongoose = require("mongoose");


const MemberModel = mongoose.model("member", {

  membership_id: {
    type: String,

  },

  first_name: {
    type: String,
    required: true
  },

  last_name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true
  },

  alternate_phone: {
    type: String
  },

  date_of_birth: {
    type: String,
    required: true
  },

  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    default: "Male"
  },

  address_line1: {
    type: String
  },

  address_line2: {
    type: String
  },

  city: {
    type: String
  },

  state: {

    type: String
  },

  postal_code: {
    type: String
  },

  country: {
    type: String
  },

  emergency_contact_name: {
    type: String

  },

  emergency_contact_phone: {
    type: String,
    required: true
  },

  medical_conditions: {
    type: String,
    required: true
  },

  medications: {
    type: String
  },

  dietary_restrictions: {
    type: String
  },

  fitness_goals: {
    type: String
  },

  height: {
    type: Number,
    required: true
  },

  weight: {
    type: String,
    required: true
  },

  blood_group: {
    type: String,
    required: true,

  },

  join_date: {
    type: Date
  },

  membership_plan_id: {
    type: String
  },

  membership_start_date: {
    type: Date,
    required: true
  },

  membership_end_date: {
    type: Date,
    required: true
  },

  membership_status: {
    type: String,
  },

  is_active: {
    type: Boolean,
  },

  profile_image: {
    type: String,
    default: ""
  },

  emergency_contact_relation: {
    type: String,
    required: true
  },


  created_at: {
    type: String
  },

  updated_at: {
    type: String
  }



})

module.exports = MemberModel

