const nodemailer = require("nodemailer");

exports.submitContactForm = async (req, res, next) => {
  try {
    const { name, email, message, phone } = req.body;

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
      subject: "New Contact Form Submission",
      html: `<h3>Contact Form Submission</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone || ''}</p>
        <p><b>Message:</b> ${message}</p>`
    };
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Contact form submitted successfully." });
  } catch (err) {
    next(err);
  }
};