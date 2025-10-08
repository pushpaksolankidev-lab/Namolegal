const express = require('express');
const router = express.Router();

const userController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");

/*--------------Public route ------------------*/
router.post("/login",  userController.userLogin);
router.post("/register", upload.single("image"), userController.userRegister);

/*--------------Private route------------------*/
router.get("/userlist", authMiddleware, userController.userList);
router.get("/userid/:id", authMiddleware, userController.userListID);
router.put("/userUpdate/:id",  userController.userUpdate);
router.delete("/userDelete/:id",authMiddleware, userController.userDelete);




module.exports = router