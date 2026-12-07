const express = require("express")

const router = express.Router()

const controller = require("./Member.Controller")
const upload = require("../middleware/multer")

router.get("/member/list",controller.list)
router.get("/member/show/:id",controller.show)
router.post("/member/store", upload.single("profile_image"), controller.store)
router.put("/member/update/:id",upload.single("profile_image"),controller.updated)
router.delete("/member/delete/:id",controller.deleted)

module.exports = router 