const express = require("express")
const ConnectDb = require("./Db/Db")

const trainerroute = require("./Trainers/Trainers.Route")
const adminroute =  require("./Admin/Admin.Route")
const attendanceroute = require("./Attendance/Attendance.Route")
const enrollmentroute = require ("./Class_enrollment/enrollment.Route")
const classesroute = require ("./Classes/Classes.Route")
const memberroute = require ("./Members/Member.Route")
const membershiproute = require ("./Membership_Plan/Membership.Route")
const notificationroute = require ("./Notification/Notification.Route")
const paymentroute = require ("./Payment/Payment.Route")
const plansroute = require ("./Payment_Plans/Plans.Route")
const profileroute = require ("./Profile/Profile.Route")
const settingroute = require ("./Settings/Settings.Route")
const cors = require("cors")
const path = require('path')




const app = express()

app.use(cors())

app.use(express.json())

ConnectDb()
 app.use("/api",trainerroute);
 app.use("/api",adminroute);
 app.use("/api",attendanceroute);
 app.use("/api",enrollmentroute);
 app.use("/api",classesroute);
 app.use("/api",memberroute);
 app.use("/api",membershiproute);
 app.use("/api",notificationroute);
 app.use("/api",paymentroute);
 app.use("/api",plansroute);
 app.use("/api",profileroute);
 app.use("/api",settingroute);



module.exports = app