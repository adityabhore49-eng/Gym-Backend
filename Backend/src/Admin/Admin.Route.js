const express = require("express")

const router = express.Router()

const Admincontroller = require("../Admin/Admin.Controller")

router.get("/Admin/list",Admincontroller.list);
router.get("/Admin/show/:id",Admincontroller.show);
router.post("/Admin/store",Admincontroller.store);
router.put("/Admin/update",Admincontroller.updated);
router.delete("/Admin/delete/:id",Admincontroller.deleted);

module.exports=router