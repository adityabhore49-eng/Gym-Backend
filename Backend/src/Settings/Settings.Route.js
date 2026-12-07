const express = require("express")

const router = express.Router()

const controller = require("./Settings.Controller")

router.get("/setting/list",controller.list)
router.get("/setting/show/:id",controller.show)
router.post("/setting/store",controller.store)
router.put("/setting/update",controller.updated)
router.delete("/setting/delete/:id",controller.deleted)

module.exports = router