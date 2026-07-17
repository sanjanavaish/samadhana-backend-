const Donation = require("../models/donation");
const nodemailer = require("nodemailer");
const PDFDocument = require("pdfkit");
const streamBuffers = require("stream-buffers");
const path = require("path");

// Theme constants
const primaryColor = "#0A7C6B";
const primaryText = "#222";
const LOGO_PATH = path.join(__dirname, "..", "..", "public", "logo.png");
const FONT_PATH = path.join(
  __dirname,
  "..",
  "..",
  "public",
  "NotoSans-Regular.ttf"
);

exports.createDonation = async (req, res, next) => {
  try {
    const donation = await Donation.create(req.body);
    res.status(201).json(donation);
  } catch (err) {
    next(err);
  }
};

exports.getDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find().populate("user");
    res.json(donations);
  } catch (err) {
    next(err);
  }
};

exports.sendReceipt = async (req, res) => {
  const { email, name, amount, paymentId, orderId } = req.body;

  if (!email || !name || !amount || !paymentId || !orderId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    // Generate a PDF
    const doc = new PDFDocument();
    const writableBuffer = new streamBuffers.WritableStreamBuffer();
    doc.pipe(writableBuffer);

    doc.registerFont("NotoSans", FONT_PATH);
    doc.font("NotoSans");

    // Border
    doc
      .rect(10, 10, doc.page.width - 20, doc.page.height - 20)
      .lineWidth(1)
      .strokeColor(primaryColor)
      .stroke();

    // Header
    try {
      doc.image(LOGO_PATH, 30, 30, {
        width: 60,
        height: 60,
      });
    } catch (e) {
      console.error("Logo image not found or failed to load:", e.message);
    }
    doc
      .font("Helvetica-Bold")
      .fontSize(22)
      .text("Samadhaan Trust", 100, 35, { align: "left" })
      .font("Helvetica")
      .fontSize(10)
      .fillColor("black")
      .text("www.samadhaantrust.org", 100, 60, { align: "left" })
      .text("support@samadhaantrust.org", 100, 75, { align: "left" });

    // Receipt Title and Number
    doc
      .moveDown(2)
      .font("Helvetica-Bold")
      .fontSize(18)
      .fillColor(primaryText)
      .text("Donation Receipt", { align: "center", underline: true });
    doc
      .moveDown(0.5)
      .font("Helvetica")
      .fontSize(12)
      .fillColor("black")
      .text(`Receipt No: ${paymentId}`, { align: "center" });

    // Thank you message
    doc
      .moveDown(1)
      .font("Helvetica")
      .fontSize(13)
      .fillColor("#222")
      .text(
        `Thank you, ${name}, for your generous donation to Samadhaan Trust. Your support helps us continue our mission.`,
        {
          align: "center",
        }
      );

    // Donation Details Table
    doc.moveDown(1.5);
    const detailsTop = doc.y;

    doc
      .font("Helvetica-Bold")
      .fontSize(14)
      .fillColor(primaryColor)
      .text("Donation Details", 50, detailsTop);

    doc
      .moveDown(0.5)
      .font("NotoSans")
      .fontSize(12)
      .fillColor("black")
      .text(`Donor Name: `, 60, doc.y, { continued: true })
      .fillColor(primaryText)
      .text(` ${name}`)
      .fillColor("black")
      .text(`Amount: `, 60, doc.y, { continued: true })
      .fillColor(primaryText)
      .text(` ₹${amount}`)
      .fillColor("black")
      .text(`Payment ID: `, 60, doc.y, { continued: true })
      .fillColor(primaryText)
      .text(` ${paymentId}`)
      .fillColor("black")
      .text(`Order ID: `, 60, doc.y, { continued: true })
      .fillColor(primaryText)
      .text(` ${orderId}`)
      .fillColor("black")
      .text(`Date: `, 60, doc.y, { continued: true })
      .fillColor(primaryText)
      .text(` ${new Date().toISOString()}`);

    // Optional: Add signature/stamp image
    try {
      doc.image(
        path.join(__dirname, "..", "..", "public", "stamp.png"),
        doc.page.width - 150,
        doc.page.height - 250,
        { width: 100 }
      );
    } catch (e) {
      console.error("Signature image not found or failed to load:", e.message);
    }

    // Footer
    doc
      .font("NotoSans")
      .fontSize(10)
      .fillColor(primaryColor)
      .text(
        "Samadhaan Trust | www.samadhaantrust.org | support@samadhaantrust.org",
        0,
        doc.page.height - 88,
        { align: "center", width: doc.page.width }
      );

    doc.end();
    const pdfBuffer = await new Promise((resolve, reject) => {
      writableBuffer.on("finish", () => {
        resolve(writableBuffer.getContents());
      });
      writableBuffer.on("error", reject);
    });
    if (!pdfBuffer) {
      throw new Error("Failed to generate PDF");
    }

    // Send email with attachment
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Samadhaan Trust" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "Thank You for Your Donation – Receipt Attached",
      html: `
        <p>Dear ${name},</p>
    <p>Thank you for your generous donation to <b>Samadhaan Trust</b>.</p>
    <p>Please find your official donation receipt attached with this email.</p>
    <ul>
      <li><b>Amount:</b> ₹${amount}</li>
      <li><b>Payment ID:</b> ${paymentId}</li>
      <li><b>Order ID:</b> ${orderId}</li>
      <li><b>Date:</b> ${new Date().toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
      })}</li>
    </ul>
    <p>If you have any questions, feel free to contact us at <a href="mailto:support@samadhaantrust.org">support@samadhaantrust.org</a>.</p>
    <p>Warm regards,<br/>Samadhaan Trust Team</p>
    <hr/>
    <div style="font-size:12px;color:#888;">
      Samadhaan Trust | <a href="https://www.samadhaantrust.org">www.samadhaantrust.org</a> | support@samadhaantrust.org
    </div>
        `,
      attachments: [
        {
          filename: `Donation-Receipt-${Date.now()}.pdf`,
          content: pdfBuffer,
        },
      ],
    };

    await transporter.sendMail(mailOptions);

    console.log(`PDF receipt sent to ${email}`);
    res.status(200).json({ message: "PDF Receipt sent successfully" });
  } catch (error) {
    console.error("Error sending receipt email:", error);
    res
      .status(500)
      .json({ message: "Failed to send PDF receipt", error: error.message });
  }
};
