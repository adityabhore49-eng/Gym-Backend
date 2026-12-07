const express = require("express")

const router = express.Router()

const controller = require("./Attendance.Controller")

router.get("/attendance/list",controller.list)
router.get("/attendance/show/:id",controller.show);
router.post("/attendance/store",controller.store);
router.put("/attendance/update/:id",controller.updated);
router.delete("/attendance/delete/:id",controller.deleted);

module.exports=router
