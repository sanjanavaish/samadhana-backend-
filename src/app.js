const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/user.routes.js");
const donationRoutes = require("./routes/donation.routes.js");
const volunteerRoutes = require("./routes/volunteer.routes.js");
const helpRequestRoutes = require("./routes/helpRequest.routes.js");
const paymentRoutes = require("./routes/payment.routes.js");
const contactRoutes = require("./routes/contact.routes.js");
const errorHandler = require("./middlewares/errorHandler");
const webhookRoutes = require("./routes/webhook.routes");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/volunteers", volunteerRoutes);
app.use("/api/help-requests", helpRequestRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/webhooks", webhookRoutes);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.send({
    message: "Welcome to the Samadhaan Trust API",
    version: "1.0.0",
  });
});

module.exports = app;
