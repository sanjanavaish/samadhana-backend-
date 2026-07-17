const express = require("express");
const router = express.Router();
const contactController = require("../controllers/contact.controller.js");

router.post("/", contactController.submitContactForm);

module.exports = router;