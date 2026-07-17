const express = require("express");
const router = express.Router();
const volunteerController = require("../controllers/volunteer.controller.js");

router.post("/", volunteerController.createVolunteer);
router.get("/", volunteerController.getVolunteers);

module.exports = router;
