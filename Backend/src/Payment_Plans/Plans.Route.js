const express = require("express")

const router = express.Router()

const controller = require("./Plans.Controller")

router.get("/plans/list",controller.list)
router.get("/plans/show/:id",controller.show)
router.post("/plans/store",controller.store)
router.put("/plans/update",controller.updated)
router.delete("/plans/delete/:id",controller.deleted)

module.exports = router