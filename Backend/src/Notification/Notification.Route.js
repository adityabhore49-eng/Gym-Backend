const express = require("express")

const router = express.Router()

const controller = require("./Notification.Controller")

router.get("/notification/list",controller.list)
router.get("/notification/show/:id",controller.show)
router.post("/notification/store",controller.store)
router.put("/notification/update",controller.updated)
router.delete("/notification/delete/:id",controller.deleted)

module.exports = router