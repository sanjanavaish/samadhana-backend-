
const Volunteer = require("../models/volunteer");
const nodemailer = require("nodemailer");


exports.createVolunteer = async (req, res, next) => {
  try {
    const volunteer = await Volunteer.create(req.body);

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
      subject: "New Volunteer Registration",
      html: `<h3>New Volunteer Details</h3>
        <p><b>Name:</b> ${volunteer.name}</p>
        <p><b>Email:</b> ${volunteer.email}</p>
        <p><b>Phone:</b> ${volunteer.phone || ''}</p>
        <p><b>Age:</b> ${volunteer.age || ''}</p>
        <p><b>Occupation:</b> ${volunteer.occupation || ''}</p>
        <p><b>Location:</b> ${volunteer.location || ''}</p>
        <p><b>Skills:</b> ${(Array.isArray(volunteer.skills) ? volunteer.skills.join(', ') : volunteer.skills) || ''}</p>
        <p><b>Areas of Interest:</b> ${(Array.isArray(volunteer.interests) ? volunteer.interests.join(', ') : volunteer.interests) || ''}</p>
        <p><b>Availability:</b> ${volunteer.availability || ''}</p>
        <p><b>Experience:</b> ${volunteer.experience || ''}</p>
        <p><b>Motivation:</b> ${volunteer.motivation || ''}</p>`
    };
    await transporter.sendMail(mailOptions);

    res.status(201).json(volunteer);
  } catch (err) {
    // Handle duplicate email error
    if (err.code === 11000 && err.keyPattern && err.keyPattern.email) {
      return res.status(409).json({ message: "This email is already registered as a volunteer." });
    }
    next(err);
  }
};

exports.getVolunteers = async (req, res, next) => {
  try {
    const volunteers = await Volunteer.find();
    res.json(volunteers);
  } catch (err) {
    next(err);
  }
};
