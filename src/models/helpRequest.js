const mongoose = require("mongoose");

const helpRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  address: String,
  helpType: String,
  urgency: String,
  description: { type: String, required: true },
  familySize: String,
  monthlyIncome: String,
  documents: String,
  previousHelp: String,
  status: {
    type: String,
    enum: ["pending", "in-progress", "resolved"],
    default: "pending",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("HelpRequest", helpRequestSchema);
