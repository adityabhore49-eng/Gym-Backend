const express = require("express")

const router = express.Router()

const controller = require("./enrollment.Controller")

router.get("/enrollment/list",controller.list)
router.get("/enrollment/show/:id",controller.show)
router.post("/enrollment/store",controller.store)
router.put("/enrollment/update",controller.updated)
router.delete("/enrollment/delete/:id",controller.deleted)

module.exports = router