const express = require("express");
const router = express.Router();
const donationController = require("../controllers/donation.controller.js");
const { sendReceipt } = require("../controllers/donation.controller.js");

router.post("/", donationController.createDonation);
router.get("/", donationController.getDonations);
router.post("/receipt", sendReceipt);

module.exports = router;
