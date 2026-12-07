const express = require("express")

const router = express.Router()

const controller = require("./Classes.Controller")

router.get("/classes/list",controller.list)
router.get("/classes/show/:id",controller.show)
router.post("/classes/store",controller.store)
router.put("/classes/update/:id",controller.updated)
router.delete("/classes/delete/:id",controller.deleted)

module.exports = router