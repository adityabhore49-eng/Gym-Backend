const express = require("express")

const router = express.Router()

const controller = require("./Membership.Controller")

router.get("/membership/list",controller.list)
router.get("/membership/show/:id",controller.show)
router.post("/membership/store",controller.store)
router.put("/membership/update/:id",controller.updated)
router.delete("/membership/delete/:id",controller.deleted)

module.exports = router