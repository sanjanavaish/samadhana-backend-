const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller.js");

router.post("/", userController.createUser);
router.get("/", userController.getUsers);

module.exports = router;
