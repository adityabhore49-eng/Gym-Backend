const express = require("express")

const router = express.Router()

const controller = require("./Payment.Controller")

router.get("/payment/list",controller.list)
router.get("/payment/show/:id",controller.show)
router.post("/payment/store",controller.store)
router.put("/payment/update/:id",controller.updated)
router.delete("/payment/delete/:id",controller.deleted)

module.exports = router