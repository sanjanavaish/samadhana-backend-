
const HelpRequest = require("../models/helpRequest");
const nodemailer = require("nodemailer");


exports.createHelpRequest = async (req, res, next) => {
  try {
    const helpRequest = await HelpRequest.create(req.body);

    // Send email notification
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `Samadhaan Trust <${process.env.GMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.GMAIL_USER,
      subject: "New Help Request Submitted",
      html: `<h3>Help Request Details</h3>
        <p><b>Name:</b> ${helpRequest.name}</p>
        <p><b>Email:</b> ${helpRequest.email}</p>
        <p><b>Phone:</b> ${helpRequest.phone || ''}</p>
        <p><b>Address:</b> ${helpRequest.address || ''}</p>
        <p><b>Family Size:</b> ${helpRequest.familySize || ''}</p>
        <p><b>Type of Help Needed:</b> ${helpRequest.helpType || ''}</p>
        <p><b>Urgency:</b> ${helpRequest.urgency || ''}</p>
        <p><b>Description:</b> ${helpRequest.description || ''}</p>
        <p><b>Monthly Income:</b> ${helpRequest.monthlyIncome || ''}</p>
        <p><b>Documents:</b> ${helpRequest.documents || ''}</p>
        <p><b>Previous Help:</b> ${helpRequest.previousHelp || ''}</p>`
    };
    await transporter.sendMail(mailOptions);

    res.status(201).json(helpRequest);
  } catch (err) {
    next(err);
  }
};

exports.getHelpRequests = async (req, res, next) => {
  try {
    const helpRequests = await HelpRequest.find();
    res.json(helpRequests);
  } catch (err) {
    next(err);
  }
};
