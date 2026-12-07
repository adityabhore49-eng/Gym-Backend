const express = require("express");

const router = express.Router();


const Trainercontroller = require("../Trainers/Trainers.Controllers");
const upload = require("../middleware/multer");

router.post("/trainer/store", upload.single("profile_image"), Trainercontroller.store)
router.get("/trainer/list", Trainercontroller.list)
router.get("/trainer/show/:id", Trainercontroller.show)
router.put("/trainer/update/:id",upload.single("profile_image"), Trainercontroller.updated)
router.delete("/trainer/delete/:id", Trainercontroller.deleted)


module.exports = router     