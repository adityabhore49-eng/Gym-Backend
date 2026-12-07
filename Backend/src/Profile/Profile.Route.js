const express = require("express")

const router = express.Router()

const controller = require("./Profile.Controller")

router.get("/profile/list",controller.list)
router.get("/profile/show/:id",controller.show)
router.post("/profile/store",controller.store)
router.put("/profile/update",controller.updated)
router.delete("/profile/delete/:id",controller.deleted)

module.exports = router