const express = require("express");
const router = express.Router();
const helpRequestController = require("../controllers/helpRequest.controller");

router.post("/", helpRequestController.createHelpRequest);
router.get("/", helpRequestController.getHelpRequests);

module.exports = router;
