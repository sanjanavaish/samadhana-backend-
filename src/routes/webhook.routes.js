const express = require("express");
const router = express.Router();
const donationController = require("../controllers/donation.controller");
const paymentController = require("../controllers/payment.controller");

// Donation endpoints
router.post("/", donationController.createDonation);
router.get("/", donationController.getDonations);

// Razorpay webhook endpoint
router.post(
  "/razorpay",
  express.raw({ type: "application/json" }),
  paymentController.razorpayWebhook
);

module.exports = router;
